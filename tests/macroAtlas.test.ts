import { describe, expect, it } from 'vitest';
import { HISTORICAL_CASE_STUDIES } from '../src/data/macroAtlasCases';
import { MACRO_REGIMES, REGIME_FAMILIES } from '../src/data/macroAtlasRegimes';
import { generateClientBrief } from '../src/engine/briefGenerator';
import {
  buildWorkbenchDraftFromCaseStudy,
  evaluateBlindDiagnosis,
  getCasesByRegime,
  updateAtlasProgress,
} from '../src/engine/macroAtlasEngine';
import { diagnoseSeason, evaluateChecklist } from '../src/engine/scoringEngine';

describe('Macro Atlas — 12 Regimes & 24 Historical Case Studies', () => {
  it('covers 12 distinct regimes across 4 master families', () => {
    expect(REGIME_FAMILIES).toHaveLength(4);
    expect(MACRO_REGIMES).toHaveLength(12);
    const ids = new Set(MACRO_REGIMES.map((r) => r.id));
    expect(ids.size).toBe(12);

    for (const fam of REGIME_FAMILIES) {
      const members = MACRO_REGIMES.filter((r) => r.family === fam.id);
      expect(members.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('provides exactly 24 valid historical case studies (2 per regime)', () => {
    expect(HISTORICAL_CASE_STUDIES).toHaveLength(24);
    for (const regime of MACRO_REGIMES) {
      const cases = getCasesByRegime(regime.id);
      expect(cases).toHaveLength(2);
      for (const cs of cases) {
        expect(cs.blindBriefing.clueMetrics.length).toBeGreaterThanOrEqual(3);
        expect(cs.blindBriefing.actionOptions.length).toBe(3);
        expect(cs.blindBriefing.correctActionIndex).toBeGreaterThanOrEqual(0);
        expect(cs.blindBriefing.correctActionIndex).toBeLessThan(3);
      }
    }
  });

  it('evaluates blind diagnosis and updates mastery progress cleanly', () => {
    const asia1997 = HISTORICAL_CASE_STUDIES.find(
      (c) => c.id === 'cs-r10-asia-1997'
    )!;
    const pass = evaluateBlindDiagnosis(
      asia1997,
      'R10',
      asia1997.blindBriefing.correctActionIndex
    );
    expect(pass.fullPass).toBe(true);
    expect(pass.scoreEarned).toBe(2);

    const progress = updateAtlasProgress(
      {
        completedCaseIds: [],
        correctRegimeCount: 0,
        correctActionCount: 0,
        totalAttempts: 0,
      },
      asia1997.id,
      pass
    );
    expect(progress.completedCaseIds).toContain(asia1997.id);
    expect(progress.totalAttempts).toBe(1);

    const partial = evaluateBlindDiagnosis(asia1997, 'R01', 0);
    expect(partial.fullPass).toBe(false);
    expect(partial.scoreEarned).toBe(1);
  });

  it('converts any historical case study into a ready A-Z WorkbenchDraft and 5-part brief', () => {
    const japanDeflation = HISTORICAL_CASE_STUDIES.find(
      (c) => c.id === 'cs-r06-jp-1990'
    )!;
    const draft = buildWorkbenchDraftFromCaseStudy(japanDeflation);
    const summary = evaluateChecklist(draft.answers);
    const season = diagnoseSeason(draft, summary);
    const brief = generateClientBrief(draft, summary, season);

    expect(draft.eventTitle).toContain('R06');
    expect(summary.completedCount).toBeGreaterThanOrEqual(6);
    expect(brief).toContain('1. Tóm tắt Tín hiệu & Phân loại');
    expect(brief).toContain('5. Hành động Khuyến nghị cho Danh mục');
  });
});
