import { HISTORICAL_CASE_STUDIES } from '../data/macroAtlasCases';
import { MACRO_REGIMES } from '../data/macroAtlasRegimes';
import type { WorkbenchDraft } from '../types/macro';
import type {
  AtlasPracticeProgress,
  HistoricalCaseStudy,
  MacroRegimeDef,
  RegimeFamilyId,
} from '../types/macroAtlas';
import { createEmptyAnswers } from './scoringEngine';

export function getRegimeById(regimeId: string): MacroRegimeDef | undefined {
  return MACRO_REGIMES.find((r) => r.id === regimeId);
}

export function getCasesByRegime(regimeId: string): HistoricalCaseStudy[] {
  return HISTORICAL_CASE_STUDIES.filter((c) => c.regimeId === regimeId);
}

export function getCasesByFamily(family: RegimeFamilyId): HistoricalCaseStudy[] {
  const regimeIds = new Set(
    MACRO_REGIMES.filter((r) => r.family === family).map((r) => r.id)
  );
  return HISTORICAL_CASE_STUDIES.filter((c) => regimeIds.has(c.regimeId));
}

export interface BlindEvaluationResult {
  isRegimeCorrect: boolean;
  isActionCorrect: boolean;
  fullPass: boolean;
  expectedRegime: MacroRegimeDef;
  scoreEarned: number; // 0, 1, or 2
}

export function evaluateBlindDiagnosis(
  caseStudy: HistoricalCaseStudy,
  pickedRegimeId: string,
  pickedActionIndex: number
): BlindEvaluationResult {
  const expectedRegime = getRegimeById(caseStudy.regimeId) ?? MACRO_REGIMES[0];
  const isRegimeCorrect = pickedRegimeId === caseStudy.regimeId;
  const isActionCorrect =
    pickedActionIndex === caseStudy.blindBriefing.correctActionIndex;
  const scoreEarned = (isRegimeCorrect ? 1 : 0) + (isActionCorrect ? 1 : 0);

  return {
    isRegimeCorrect,
    isActionCorrect,
    fullPass: isRegimeCorrect && isActionCorrect,
    expectedRegime,
    scoreEarned,
  };
}

export function updateAtlasProgress(
  prev: AtlasPracticeProgress,
  caseId: string,
  evalResult: BlindEvaluationResult
): AtlasPracticeProgress {
  const completedSet = new Set(prev.completedCaseIds);
  if (evalResult.fullPass) {
    completedSet.add(caseId);
  }
  return {
    completedCaseIds: Array.from(completedSet),
    correctRegimeCount:
      prev.correctRegimeCount + (evalResult.isRegimeCorrect ? 1 : 0),
    correctActionCount:
      prev.correctActionCount + (evalResult.isActionCorrect ? 1 : 0),
    totalAttempts: prev.totalAttempts + 1,
  };
}

/**
 * Converts any of the 24 historical case studies into a fully pre-seeded A-Z WorkbenchDraft
 * so the user can practice the 22-item checklist and write a 5-part client brief as if they
 * were a broker advising clients right at that historical moment.
 */
export function buildWorkbenchDraftFromCaseStudy(
  caseStudy: HistoricalCaseStudy
): WorkbenchDraft {
  const regime = getRegimeById(caseStudy.regimeId) ?? MACRO_REGIMES[0];
  const seed = caseStudy.workbenchSeed;
  const answers = createEmptyAnswers();

  const positiveRegime =
    regime.seasonMapping === 'spring' || regime.seasonMapping === 'winter';
  const defaultSignal = positiveRegime
    ? 'positive'
    : regime.seasonMapping === 'summer'
      ? 'neutral'
      : 'negative';

  answers.A1 = {
    status: 'done',
    signal: defaultSignal,
    note: `Case Study lịch sử (${caseStudy.region} · ${caseStudy.period}): ${caseStudy.shortSubtitle}`,
  };
  answers.A2 = {
    status: 'done',
    signal: defaultSignal,
    note: regime.adAsMechanism,
  };
  answers.B4 = {
    status: 'done',
    signal: defaultSignal,
    note: `Nhận diện chế độ [${regime.code}] ${regime.name}.`,
  };
  answers.C1 = {
    status: 'done',
    signal: defaultSignal,
    note: regime.policyReaction,
  };
  answers.D1 = {
    status: 'done',
    signal: defaultSignal,
    note: regime.equityImpact,
  };
  answers.E1 = {
    status: 'done',
    signal: defaultSignal,
    note: `Ưu tiên: ${regime.winningSectors.join(', ')}. Tránh: ${regime.avoidSectors.join(', ')}.`,
  };
  answers.F2 = {
    status: 'done',
    signal: defaultSignal,
    note: regime.marginRule,
  };

  return {
    id: `atlas-${caseStudy.id}-${Date.now()}`,
    date: new Date().toISOString().slice(0, 10),
    inputType: seed.inputType,
    eventTitle: `[Case ${regime.code}] ${caseStudy.title}`,
    eventSummary: `${caseStudy.historicalContext} (${caseStudy.blindBriefing.clueMetrics.slice(0, 2).join('; ')}).`,
    macroAxis: seed.macroAxis,
    shifts: { ...seed.shifts },
    regulatorPriority: seed.regulatorPriority,
    corridorSignal: seed.corridorSignal,
    yieldCurveState: seed.yieldCurveState,
    seasonOverride: regime.seasonMapping,
    policyDirection: seed.policyDirection,
    beneficiarySectors: [...regime.winningSectors],
    riskSectors: [...regime.avoidSectors],
    equityAllocation: seed.equityAllocation,
    defensiveAllocation: seed.defensiveAllocation,
    marginGuidance: seed.marginGuidance,
    clientStatus: 'Chờ rà soát',
    answers,
  };
}
