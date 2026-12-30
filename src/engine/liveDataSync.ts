import type { HistoricalPoint, MacroIndicator } from '../types/macro';
import { syncWorldBankIndicators } from './worldBankClient';

export interface FredRow {
  date: string; // YYYY-MM-DD
  value: number;
}

export function parseFredCsv(csvText: string): FredRow[] {
  const lines = csvText.trim().split(/\r?\n/);
  const rows: FredRow[] = [];
  for (let i = 1; i < lines.length; i += 1) {
    const line = lines[i].trim();
    if (!line) continue;
    const [datePart, valPart] = line.split(',');
    if (!datePart || !valPart || valPart === '.') continue;
    const num = Number(valPart);
    if (Number.isFinite(num)) {
      rows.push({ date: datePart.trim(), value: num });
    }
  }
  return rows;
}

function dateToQuarterLabel(isoDate: string): string {
  const [y, m] = isoDate.split('-');
  const month = Number(m);
  const q = Math.ceil(month / 3);
  return `Q${q}/${y.slice(-2)}`;
}

function dateToMonthLabel(isoDate: string): string {
  const [y, m] = isoDate.split('-');
  return `T${Number(m)}/${y.slice(-2)}`;
}

/**
 * Computes 12-month YoY CPI (%) from FRED monthly index series (CPIAUCSL).
 */
export function computeMonthlyCpiYoY(rows: FredRow[]): FredRow[] {
  const byMonth = new Map<string, number>();
  for (const r of rows) {
    byMonth.set(r.date.slice(0, 7), r.value);
  }
  const yoy: FredRow[] = [];
  for (const r of rows) {
    const year = Number(r.date.slice(0, 4));
    const ymPrev = `${year - 1}-${r.date.slice(5, 7)}`;
    const prevVal = byMonth.get(ymPrev);
    if (prevVal && prevVal > 0) {
      const pct = Number((((r.value - prevVal) / prevVal) * 100).toFixed(2));
      yoy.push({ date: r.date, value: pct });
    }
  }
  return yoy;
}

/**
 * Samples a monthly or quarterly FRED series into recent quarterly checkpoints
 * (from 2024 onward) plus the latest available monthly point if newer than quarter end.
 */
export function sampleFredQuarterlyHistory(
  rows: FredRow[],
  isMonthly: boolean,
  minYear = 2024
): HistoricalPoint[] {
  const filtered = rows.filter((r) => Number(r.date.slice(0, 4)) >= minYear);
  if (filtered.length === 0) return [];

  if (!isMonthly) {
    return filtered.slice(-12).map((r) => ({
      period: dateToQuarterLabel(r.date),
      value: Number(r.value.toFixed(2)),
    }));
  }

  const points: HistoricalPoint[] = [];
  const seen = new Set<string>();
  for (let i = 0; i < filtered.length; i += 1) {
    const r = filtered[i];
    const month = Number(r.date.slice(5, 7));
    const isQuarterEnd = month === 3 || month === 6 || month === 9 || month === 12;
    const isLast = i === filtered.length - 1;
    if (isQuarterEnd) {
      const label = dateToQuarterLabel(r.date);
      if (!seen.has(label)) {
        seen.add(label);
        points.push({ period: label, value: Number(r.value.toFixed(2)) });
      }
    } else if (isLast) {
      const label = dateToMonthLabel(r.date);
      points.push({ period: label, value: Number(r.value.toFixed(2)) });
    }
  }
  return points.slice(-12);
}

async function fetchFredSeries(seriesId: string, cosd: string): Promise<FredRow[]> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const url = `/api/fred?id=${encodeURIComponent(seriesId)}&cosd=${encodeURIComponent(cosd)}`;
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) return [];
    const text = await res.text();
    if (!text.includes('observation_date')) return [];
    return parseFredCsv(text);
  } catch {
    return [];
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchLiveUsdVnd(): Promise<{ rate: number; dateLabel: string } | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch('https://open.er-api.com/v6/latest/USD', {
      signal: controller.signal,
    });
    if (!res.ok) return null;
    const json = (await res.json()) as {
      result?: string;
      time_last_update_utc?: string;
      rates?: { VND?: number };
    };
    const vnd = json.rates?.VND;
    if (json.result !== 'success' || typeof vnd !== 'number' || !Number.isFinite(vnd)) {
      return null;
    }
    const d = json.time_last_update_utc
      ? new Date(json.time_last_update_utc)
      : new Date();
    const label = `${String(d.getDate()).padStart(2, '0')}/${String(
      d.getMonth() + 1
    ).padStart(2, '0')}/${String(d.getFullYear()).slice(-2)}`;
    return {
      rate: Math.round(vnd),
      dateLabel: label,
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export interface LiveSyncReport {
  updatedIndicators: MacroIndicator[];
  fredCount: number;
  fxUpdated: boolean;
  worldBankCount: number;
  summaryText: string;
}

export async function syncAllLiveSources(
  indicators: MacroIndicator[]
): Promise<LiveSyncReport> {
  const [wbResult, fxData, usGdpRows, usCpiRows, fedRows, usDebtRows, us10yRows] =
    await Promise.all([
      syncWorldBankIndicators(indicators),
      fetchLiveUsdVnd(),
      fetchFredSeries('A191RO1Q156NBEA', '2024-01-01'),
      fetchFredSeries('CPIAUCSL', '2023-01-01'),
      fetchFredSeries('FEDFUNDS', '2024-01-01'),
      fetchFredSeries('GFDEGDQ188S', '2024-01-01'),
      fetchFredSeries('DGS10', '2026-01-01'),
    ]);

  let next = [...wbResult.updatedIndicators];
  let fredCount = 0;

  const applySeries = (
    id: string,
    points: HistoricalPoint[],
    sourceLabel: string,
    statusFn?: (val: number) => MacroIndicator['status']
  ) => {
    if (points.length < 2) return;
    const idx = next.findIndex((x) => x.id === id);
    if (idx < 0) return;
    const latest = points[points.length - 1];
    const prev = points[points.length - 2];
    next[idx] = {
      ...next[idx],
      value: latest.value,
      previousValue: prev.value,
      period: `${latest.period} (FRED live)`,
      source: sourceLabel,
      history: points,
      status: statusFn ? statusFn(latest.value) : next[idx].status,
    };
    fredCount += 1;
  };

  if (usGdpRows.length >= 2) {
    applySeries(
      'us-gdp',
      sampleFredQuarterlyHistory(usGdpRows, false, 2024),
      'FRED / BEA (A191RO1Q156NBEA)',
      (v) => (v < 0 ? 'alert' : v < 1.5 ? 'watch' : 'safe')
    );
  }

  if (usCpiRows.length >= 14) {
    const yoyRows = computeMonthlyCpiYoY(usCpiRows);
    applySeries(
      'us-cpi',
      sampleFredQuarterlyHistory(yoyRows, true, 2024),
      'FRED / BLS (CPIAUCSL YoY)',
      (v) => (v >= 3.2 ? 'alert' : v >= 2.5 ? 'watch' : 'safe')
    );
  }

  if (fedRows.length >= 2) {
    applySeries(
      'us-fed-rate',
      sampleFredQuarterlyHistory(fedRows, true, 2024),
      'FRED / Federal Reserve (FEDFUNDS)',
      (v) => (v >= 4.75 ? 'alert' : v >= 3.75 ? 'watch' : 'safe')
    );
  }

  if (usDebtRows.length >= 2) {
    applySeries(
      'us-debt',
      sampleFredQuarterlyHistory(usDebtRows, false, 2024),
      'FRED / US Treasury (GFDEGDQ188S)',
      (v) => (v >= 120 ? 'alert' : v >= 100 ? 'watch' : 'safe')
    );
  }

  if (us10yRows.length >= 2) {
    const dailyPoints: HistoricalPoint[] = us10yRows.slice(-10).map((r) => ({
      period: `${r.date.slice(8, 10)}/${r.date.slice(5, 7)}`,
      value: Number(r.value.toFixed(2)),
    }));
    applySeries(
      'us-10y',
      dailyPoints,
      'US Treasury / FRED (DGS10)',
      (v) => (v >= 4.9 ? 'alert' : v >= 4.4 ? 'watch' : 'safe')
    );
  }

  let fxUpdated = false;
  if (fxData) {
    const idx = next.findIndex((x) => x.id === 'vn-usdvnd');
    if (idx >= 0) {
      const cur = next[idx];
      const lastHist = cur.history[cur.history.length - 1];
      const updatedHist =
        lastHist && lastHist.period === fxData.dateLabel
          ? cur.history.map((pt, i) =>
              i === cur.history.length - 1 ? { ...pt, value: fxData.rate } : pt
            )
          : [...cur.history.slice(-11), { period: fxData.dateLabel, value: fxData.rate }];
      const prev =
        updatedHist.length >= 2
          ? updatedHist[updatedHist.length - 2].value
          : cur.value;
      next[idx] = {
        ...cur,
        value: fxData.rate,
        previousValue: prev,
        period: `Cập nhật ${fxData.dateLabel}`,
        source: 'ExchangeRate API (Hằng ngày)',
        history: updatedHist,
        status: fxData.rate >= 26000 ? 'alert' : fxData.rate >= 25300 ? 'watch' : 'safe',
      };
      fxUpdated = true;
    }
  }

  const parts: string[] = [];
  if (fredCount > 0) parts.push(`${fredCount}/5 chỉ số Mỹ từ FRED`);
  if (fxUpdated && fxData) parts.push(`USD/VND hôm nay (${fxData.rate.toLocaleString('vi-VN')})`);
  if (wbResult.updatedCount > 0)
    parts.push(`${wbResult.updatedCount} chuỗi năm World Bank`);

  const summaryText =
    parts.length > 0
      ? `Đã đồng bộ trực tuyến: ${parts.join(' · ')}.`
      : 'Không kết nối được nguồn trực tuyến lúc này — vẫn giữ nguyên bộ dữ liệu cục bộ.';

  return {
    updatedIndicators: next,
    fredCount,
    fxUpdated,
    worldBankCount: wbResult.updatedCount,
    summaryText,
  };
}
