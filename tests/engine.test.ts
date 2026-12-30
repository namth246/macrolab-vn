import { describe, expect, it } from 'vitest';
import { CHECKLIST_ITEMS } from '../src/data/checklistAtoZ';
import {
  hydrateIndicators,
  INITIAL_MACRO_INDICATORS,
} from '../src/data/macroIndicators';
import { INITIAL_LOGBOOK_ENTRIES, PRESET_SCENARIOS } from '../src/data/scenarios';
import { generateClientBrief } from '../src/engine/briefGenerator';
import {
  calcDebtSustainability,
  calcMoneyMultiplier,
  calcMoneySupplyM2,
  calcRealInterestRate,
  calcYieldCurve,
  evaluateBondChecklist,
} from '../src/engine/calculators';
import {
  exportLogbookToCsv,
  LOGBOOK_CSV_HEADERS,
} from '../src/engine/csvExporter';
import {
  computeMonthlyCpiYoY,
  parseFredCsv,
  sampleFredQuarterlyHistory,
} from '../src/engine/liveDataSync';
import {
  analyzeSeriesTrend,
  buildRealRateHistory,
  createBlankDraft,
  createDraftFromScenario,
  diagnoseMacroPulseSeason,
  diagnoseSeason,
  evaluateChecklist,
  evaluateMonetarySignals,
  evaluateRegulatorKpis,
} from '../src/engine/scoringEngine';
import {
  buildVnMacroSheetTemplateCsv,
  mergeCsvIntoIndicators,
} from '../src/engine/sheetImporter';

describe('Checklist & Scoring Engine', () => {
  it('contains exactly 22 checklist items from A1 to F3', () => {
    expect(CHECKLIST_ITEMS).toHaveLength(22);
    expect(CHECKLIST_ITEMS[0].code).toBe('A1');
    expect(CHECKLIST_ITEMS[CHECKLIST_ITEMS.length - 1].code).toBe('F3');
  });

  it('scores VAT reduction scenario as Spring with positive net score', () => {
    const vatScenario = PRESET_SCENARIOS.find((s) => s.id === 'case-vat-8')!;
    const draft = createDraftFromScenario(vatScenario);
    const summary = evaluateChecklist(draft.answers);
    const season = diagnoseSeason(draft, summary);

    expect(summary.totalItems).toBe(22);
    expect(summary.netScore).toBeGreaterThan(5);
    expect(season).toBe('spring');
  });

  it('scores oil +20% cost shock scenario as Stagflation', () => {
    const oilScenario = PRESET_SCENARIOS.find((s) => s.id === 'case-oil-20')!;
    const draft = createDraftFromScenario(oilScenario);
    const summary = evaluateChecklist(draft.answers);
    const season = diagnoseSeason(draft, summary);

    expect(summary.netScore).toBeLessThan(-5);
    expect(season).toBe('stagflation');
  });

  it('diagnoses Summer when AD expands but inflation & rates warn', () => {
    const draft = createBlankDraft();
    draft.shifts.adShift = 1;
    draft.answers.B1 = { status: 'done', signal: 'positive', note: 'GDP > 8.5%' };
    draft.answers.B2 = { status: 'done', signal: 'negative', note: 'CPI > 5%' };
    draft.answers.C1 = { status: 'done', signal: 'negative', note: 'NHTW nâng lãi suất' };

    const summary = evaluateChecklist(draft.answers);
    expect(diagnoseSeason(draft, summary)).toBe('summer');
  });

  it('diagnoses Winter when AD weakens but monetary policy eases with cool CPI', () => {
    const draft = createBlankDraft();
    draft.shifts.adShift = -1;
    draft.answers.B2 = { status: 'done', signal: 'positive', note: 'CPI hạ nhiệt' };
    draft.answers.C1 = { status: 'done', signal: 'positive', note: 'NHTW hạ lãi suất' };

    const summary = evaluateChecklist(draft.answers);
    expect(diagnoseSeason(draft, summary)).toBe('winter');
  });

  it('diagnoses Macro Pulse indicators accurately with multi-period timeline (late 2026 baseline)', () => {
    const pulse = diagnoseMacroPulseSeason(INITIAL_MACRO_INDICATORS);
    // Late 2026 baseline: GDP 9.95% (>= 8%) & CPI 4.44% (>= 4%) -> hot summer
    expect(pulse.season).toBe('summer');
    expect(pulse.seasonTimeline).toHaveLength(11);
    expect(pulse.trendSignals).toHaveLength(4);
    expect(pulse.transitionNote).toContain('Mùa Hạ');
  });

  it('analyzes multi-period trends and real interest rate history accurately', () => {
    const rising = analyzeSeriesTrend([
      { period: 'Q1', value: 4.0 },
      { period: 'Q2', value: 5.0 },
      { period: 'Q3', value: 6.2 },
    ]);
    expect(rising.kind).toBe('rising-streak');
    expect(rising.streakCount).toBe(2);

    const turningDown = analyzeSeriesTrend([
      { period: 'Q1', value: 49.0 },
      { period: 'Q2', value: 51.0 },
      { period: 'Q3', value: 49.8 },
    ]);
    expect(turningDown.kind).toBe('turning-down');

    const realHist = buildRealRateHistory(INITIAL_MACRO_INDICATORS);
    expect(realHist).toHaveLength(11);
    // Late 2026: policy rate 4.5 - CPI 4.44 = +0.06
    expect(realHist[realHist.length - 1].value).toBe(0.06);
  });

  it('evaluates 3 Regulator KPIs and monetary brief signals accurately', () => {
    const kpiBoard = evaluateRegulatorKpis(INITIAL_MACRO_INDICATORS);
    // Late 2026 baseline: USD/VND 26,150 & FX 2.2 months -> top concern is FX
    expect(kpiBoard.cards).toHaveLength(3);
    expect(kpiBoard.topConcern).toBe('fx');
    expect(kpiBoard.sbvOutlook).toContain('SBV-bill');

    const sbvCase = PRESET_SCENARIOS.find(
      (s) => s.id === 'case-sbv-bill-fx-ceiling'
    )!;
    const draft = createDraftFromScenario(sbvCase);
    const mon = evaluateMonetarySignals(draft);
    expect(mon.alerts.length).toBeGreaterThanOrEqual(2);

    const summary = evaluateChecklist(draft.answers);
    const brief = generateClientBrief(draft, summary, 'autumn');
    expect(brief).toContain('SBV-bill');
    expect(brief).toContain('Trọng tâm 3 KPI điều hành');
  });

  it('hydrates legacy cached indicators without history while preserving latest synced value', () => {
    const legacy = [{ id: 'vn-cpi', value: 3.95, period: 'Năm 2025 (World Bank)' }];
    const hydrated = hydrateIndicators(legacy);
    const cpi = hydrated.find((i) => i.id === 'vn-cpi')!;
    expect(cpi.history).toHaveLength(11);
    expect(cpi.value).toBe(3.95);
    expect(cpi.history[cpi.history.length - 1].value).toBe(3.95);
  });
});

describe('Live FRED Parser & Google Sheet CSV Importer', () => {
  it('parses FRED CSV and computes 12-month YoY CPI cleanly', () => {
    const rawCsv = [
      'observation_date,CPIAUCSL',
      '2024-11-01,315.0',
      '2025-03-01,320.0',
      '2025-11-01,324.45',
      '2026-03-01,330.24',
      '2026-11-01,336.45',
    ].join('\n');
    const rows = parseFredCsv(rawCsv);
    expect(rows).toHaveLength(5);

    const yoy = computeMonthlyCpiYoY(rows);
    expect(yoy).toHaveLength(3);
    expect(yoy[0].value).toBe(3.0);
    expect(yoy[2].value).toBe(3.7);

    const sampled = sampleFredQuarterlyHistory(yoy, true, 2025);
    expect(sampled[sampled.length - 1]).toEqual({ period: 'T11/26', value: 3.7 });
  });

  it('exports VN template CSV and merges updated wide-table Google Sheet CSV back', () => {
    const template = buildVnMacroSheetTemplateCsv(INITIAL_MACRO_INDICATORS);
    expect(template.startsWith('\uFEFF')).toBe(true);
    expect(template).toContain('vn-gdp');

    const incomingCsv = [
      'Kỳ,vn-gdp,vn-cpi,vn-pmi',
      'Q4/26,8.75,4.15,52.8',
    ].join('\n');
    const merged = mergeCsvIntoIndicators(
      incomingCsv,
      INITIAL_MACRO_INDICATORS,
      'Sheet Test'
    );
    expect(merged.updatedIds).toEqual(['vn-gdp', 'vn-cpi', 'vn-pmi']);
    const gdp = merged.updatedIndicators.find((i) => i.id === 'vn-gdp')!;
    expect(gdp.value).toBe(8.75);
    expect(gdp.history[gdp.history.length - 1]).toEqual({
      period: 'Q4/26',
      value: 8.75,
    });
  });
});

describe('Macro Calculators (verified against Doc 2 quiz answers)', () => {
  it('computes real interest rate (Doc 2 Quiz Q2: 5.5% - 4.0% = +1.5%)', () => {
    const res = calcRealInterestRate(5.5, 4.0);
    expect(res.realRate).toBe(1.5);
    expect(res.purchasingPowerStatus).toBe('positive');

    const neg = calcRealInterestRate(5.0, 7.0);
    expect(neg.realRate).toBe(-2.0);
    expect(neg.purchasingPowerStatus).toBe('negative');
  });

  it('computes money multiplier (Doc 2 Quiz Q5: 200M at 5% over 2 rounds = 370.5M)', () => {
    const res = calcMoneyMultiplier(200, 5, 2);
    expect(res.roundsDetail[0].newLoanIssued).toBe(190);
    expect(res.roundsDetail[1].newLoanIssued).toBe(180.5);
    expect(res.totalNewCreditAfterRounds).toBe(370.5);
    expect(res.theoreticalMultiplier).toBe(20);
  });

  it('computes debt sustainability (Doc 2 Quiz Q7: nominal 8%, CPI 6%, g 5%, p 0 -> r=2%, sustainable)', () => {
    const res = calcDebtSustainability(8, 6, 5, 40, 0);
    expect(res.realRate).toBe(2);
    expect(res.simpleRateGap).toBe(-3);
    expect(res.isSustainable).toBe(true);
    expect(res.annualDebtRatioChange).toBeLessThan(0);
  });

  it('evaluates 5-criteria bond checklist', () => {
    const safe = evaluateBondChecklist({
      issuerReputation: 5,
      collateralCashflow: 4,
      fundPurpose: 4,
      tenorAndRate: 4,
      liquidity: 4,
    });
    expect(safe.level).toBe('safe');

    const risky = evaluateBondChecklist({
      issuerReputation: 2,
      collateralCashflow: 1,
      fundPurpose: 2,
      tenorAndRate: 3,
      liquidity: 1,
    });
    expect(risky.level).toBe('high-risk');
    expect(risky.weakCriteria.length).toBeGreaterThanOrEqual(3);
  });

  it('computes MB/M2 money supply & bank-run scenario (PDF Stage 3 example)', () => {
    // PDF page 6: C = 1,000, R = 2,000 -> MB = 3,000; D = 10,000 -> M2 = 11,000; k ≈ 3.67
    const normal = calcMoneySupplyM2(1000, 2000, 10000, 0);
    expect(normal.mb).toBe(3000);
    expect(normal.m2).toBe(11000);
    expect(normal.multiplierK).toBe(3.67);
    expect(normal.isBankRunEmergency).toBe(false);

    // Emergency liquidity injection (+2,000) raises MB but keeps M2 unchanged -> k drops
    const bankRun = calcMoneySupplyM2(1000, 2000, 10000, 2000);
    expect(bankRun.mb).toBe(5000);
    expect(bankRun.m2).toBe(11000);
    expect(bankRun.multiplierK).toBe(2.2);
    expect(bankRun.isBankRunEmergency).toBe(true);
  });

  it('computes Yield Curve shapes per Expectations Theory (PDF Stage 5 Figure 2)', () => {
    // Healthy upward: [3, 3, 5, 5], 0 risk premium -> 4Y = 4.00%
    const normal = calcYieldCurve([3, 3, 5, 5], 0);
    expect(normal.points.find((p) => p.years === 4)?.rate).toBe(4);
    expect(normal.shape).toBe('normal');

    // Inverted recession warning: [3, 3, 0, 1], 0 risk premium -> 4Y = 1.75%
    const inverted = calcYieldCurve([3, 3, 0, 1], 0);
    expect(inverted.points.find((p) => p.years === 4)?.rate).toBe(1.75);
    expect(inverted.shape).toBe('inverted');

    // Flat curve: [3.5, 3.5, 3.5, 3.5]
    const flat = calcYieldCurve([3.5, 3.5, 3.5, 3.5], 0);
    expect(flat.shape).toBe('flat');
  });
});

describe('5-Part Brief & Google Sheet CSV Exporter', () => {
  it('generates structured 5-part client brief', () => {
    const vatScenario = PRESET_SCENARIOS[0];
    const draft = createDraftFromScenario(vatScenario);
    const summary = evaluateChecklist(draft.answers);
    const brief = generateClientBrief(draft, summary, 'spring');

    expect(brief).toContain('1. Tóm tắt Tín hiệu & Phân loại');
    expect(brief).toContain('2. Định vị Bối cảnh Vĩ mô');
    expect(brief).toContain('3. Kịch bản Chính sách & Dòng tiền sắp tới');
    expect(brief).toContain('4. Phân hóa Nhóm ngành');
    expect(brief).toContain('5. Hành động Khuyến nghị cho Danh mục');
  });

  it('exports UTF-8 BOM CSV with exact 10 columns matching Google Sheet Logbook', () => {
    const csv = exportLogbookToCsv(INITIAL_LOGBOOK_ENTRIES);
    expect(csv.startsWith('\uFEFF')).toBe(true);
    const lines = csv.slice(1).split('\r\n');
    expect(lines).toHaveLength(1 + INITIAL_LOGBOOK_ENTRIES.length);
    expect(lines[0]).toBe(LOGBOOK_CSV_HEADERS.join(','));
    expect(lines[2]).toContain('Chính phủ giảm thuế VAT từ 10% xuống 8%');
  });
});
