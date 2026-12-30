import type { HistoricalPoint, MacroIndicator } from '../types/macro';
import { escapeCsvCell } from './csvExporter';

function parseCsvMatrix(csvText: string): string[][] {
  const clean = csvText.replace(/^\uFEFF/, '');
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < clean.length; i += 1) {
    const ch = clean[i];
    if (inQuotes) {
      if (ch === '"' && clean[i + 1] === '"') {
        cell += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell.trim());
      cell = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && clean[i + 1] === '\n') i += 1;
      row.push(cell.trim());
      if (row.some((c) => c.length > 0)) {
        rows.push(row);
      }
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell.trim());
    if (row.some((c) => c.length > 0)) {
      rows.push(row);
    }
  }
  return rows;
}

export interface SheetImportResult {
  updatedIndicators: MacroIndicator[];
  updatedIds: string[];
  rowCount: number;
}

/**
 * Imports macro history from a CSV (downloaded from user's Google Sheet).
 * Supports TWO formats:
 * 1) Wide table: header = [Kỳ/period, vn-gdp, vn-cpi, vn-pmi, ...] (matches indicator id or shortName)
 * 2) Long table: header = [ma_chi_so, ky, gia_tri]
 */
export function mergeCsvIntoIndicators(
  csvText: string,
  indicators: MacroIndicator[],
  sourceLabel = 'Google Sheet của tôi'
): SheetImportResult {
  const matrix = parseCsvMatrix(csvText);
  if (matrix.length < 2) {
    throw new Error('File CSV cần ít nhất 1 dòng tiêu đề và 1 dòng số liệu.');
  }

  const headers = matrix[0].map((h) => h.toLowerCase().trim());
  const seriesById = new Map<string, HistoricalPoint[]>();

  const isLongFormat =
    headers.length >= 3 &&
    (headers[0].includes('ma_chi_so') ||
      headers[0] === 'id' ||
      headers[0].includes('indicator'));

  if (isLongFormat) {
    for (let r = 1; r < matrix.length; r += 1) {
      const [rawId, period, rawVal] = matrix[r];
      const id = (rawId ?? '').trim().toLowerCase();
      const val = Number((rawVal ?? '').replace(/,/g, '.'));
      if (!id || !period || !Number.isFinite(val)) continue;
      const arr = seriesById.get(id) ?? [];
      arr.push({ period: period.trim(), value: val });
      seriesById.set(id, arr);
    }
  } else {
    // Wide format: col 0 is period, other cols match indicator id or shortName
    const colToId = new Map<number, string>();
    for (let c = 1; c < headers.length; c += 1) {
      const h = headers[c];
      const matched = indicators.find(
        (ind) =>
          ind.id.toLowerCase() === h ||
          ind.shortName.toLowerCase() === h ||
          ind.name.toLowerCase() === h
      );
      if (matched) {
        colToId.set(c, matched.id);
      }
    }

    if (colToId.size === 0) {
      throw new Error(
        'Không nhận diện được cột chỉ số nào. Hãy dùng đúng tiêu đề cột như file mẫu (vd: vn-gdp, vn-cpi, vn-pmi...).'
      );
    }

    for (let r = 1; r < matrix.length; r += 1) {
      const period = (matrix[r][0] ?? '').trim();
      if (!period) continue;
      for (const [colIdx, indId] of colToId.entries()) {
        const rawCell = (matrix[r][colIdx] ?? '').trim();
        if (!rawCell) continue;
        const val = Number(rawCell.replace(/,/g, '.'));
        if (!Number.isFinite(val)) continue;
        const arr = seriesById.get(indId) ?? [];
        arr.push({ period, value: val });
        seriesById.set(indId, arr);
      }
    }
  }

  const updatedIds: string[] = [];
  const updatedIndicators = indicators.map((ind) => {
    const imported = seriesById.get(ind.id);
    if (!imported || imported.length === 0) return ind;

    // Merge by period: overwrite matching period, append new periods in order
    const merged = [...ind.history];
    for (const pt of imported) {
      const existingIdx = merged.findIndex(
        (x) => x.period.toLowerCase() === pt.period.toLowerCase()
      );
      if (existingIdx >= 0) {
        merged[existingIdx] = pt;
      } else {
        merged.push(pt);
      }
    }

    const latest = merged[merged.length - 1];
    const prev = merged.length >= 2 ? merged[merged.length - 2].value : latest.value;
    updatedIds.push(ind.id);

    return {
      ...ind,
      history: merged,
      value: latest.value,
      previousValue: prev,
      period: `${latest.period} (${sourceLabel})`,
      source: sourceLabel,
    };
  });

  if (updatedIds.length === 0) {
    throw new Error('Không tìm thấy số liệu hợp lệ nào khớp với 12 chỉ số của MacroLab VN.');
  }

  return {
    updatedIndicators,
    updatedIds,
    rowCount: matrix.length - 1,
  };
}

/**
 * Generates a ready-to-upload wide CSV template pre-populated with current VN indicators
 * so the user can import it straight into Google Sheets and sync back with 1 click.
 */
export function buildVnMacroSheetTemplateCsv(indicators: MacroIndicator[]): string {
  const vn = indicators.filter((i) => i.region === 'VN');
  const headers = ['Kỳ', ...vn.map((i) => i.id)];
  const periods = vn[0]?.history.map((h) => h.period) ?? [];

  const rows = periods.map((period) => {
    const cells = [
      period,
      ...vn.map((ind) => {
        const match = ind.history.find((h) => h.period === period);
        return match ? String(match.value) : '';
      }),
    ];
    return cells.map(escapeCsvCell).join(',');
  });

  return `\uFEFF${[headers.map(escapeCsvCell).join(','), ...rows].join('\r\n')}`;
}

export async function fetchGoogleSheetCsvViaProxy(sheetUrl: string): Promise<string> {
  const res = await fetch(
    `/api/gsheet-csv?url=${encodeURIComponent(sheetUrl.trim())}`
  );
  if (!res.ok) {
    let msg = `Không đọc được Google Sheet (HTTP ${res.status}).`;
    try {
      const json = (await res.json()) as { error?: string };
      if (json.error) msg = json.error;
    } catch {
      // ignore json parse error
    }
    throw new Error(msg);
  }
  return res.text();
}
