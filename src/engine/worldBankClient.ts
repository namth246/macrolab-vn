import type { HistoricalPoint, MacroIndicator } from '../types/macro';

interface WorldBankObservation {
  date: string;
  value: number | null;
}

export interface WorldBankSyncResult {
  updatedCount: number;
  failedIds: string[];
  updatedIndicators: MacroIndicator[];
}

/**
 * Syncs up to 10 years of official annual history from World Bank Open Data API.
 * Preserves fresher quarterly/monthly readings in `history` so annual lag never
 * overwrites current-year quarterly data.
 */
export async function syncWorldBankIndicators(
  indicators: MacroIndicator[]
): Promise<WorldBankSyncResult> {
  const updatedIndicators = [...indicators];
  let updatedCount = 0;
  const failedIds: string[] = [];

  const targets = indicators
    .map((item, index) => ({ item, index }))
    .filter(
      ({ item }) => Boolean(item.worldBankCountry && item.worldBankIndicator)
    );

  await Promise.all(
    targets.map(async ({ item, index }) => {
      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 9000);
        const url = `https://api.worldbank.org/v2/country/${item.worldBankCountry}/indicator/${item.worldBankIndicator}?format=json&per_page=14`;
        const res = await fetch(url, { signal: controller.signal });
        clearTimeout(timeout);

        if (!res.ok) {
          failedIds.push(item.id);
          return;
        }
        const json = (await res.json()) as [unknown, WorldBankObservation[]?];
        const rows = (json[1] ?? []).filter(
          (obs): obs is { date: string; value: number } =>
            typeof obs.value === 'number' && Number.isFinite(obs.value)
        );
        if (rows.length === 0) {
          failedIds.push(item.id);
          return;
        }

        const chronological: HistoricalPoint[] = [...rows]
          .slice(0, 10)
          .reverse()
          .map((obs) => ({
            period: obs.date,
            value: Number(obs.value.toFixed(2)),
          }));

        updatedIndicators[index] = {
          ...item,
          annualHistory: chronological,
        };
        updatedCount += 1;
      } catch {
        failedIds.push(item.id);
      }
    })
  );

  return {
    updatedCount,
    failedIds,
    updatedIndicators,
  };
}
