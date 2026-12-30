export type StepId = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';

export type SignalRating = 'positive' | 'neutral' | 'negative';

export type CheckStatus = 'pending' | 'done';

export type InputCategory =
  | 'Tin tức bất ngờ'
  | 'Số liệu định kỳ'
  | 'Thay đổi chính sách';

export type MacroAxis = 'AD' | 'SRAS' | 'LRAS' | 'AD+SRAS';

export type ShiftDirection = 'right' | 'left' | 'neutral';

export type EconomicSeason =
  | 'spring'
  | 'summer'
  | 'autumn'
  | 'winter'
  | 'stagflation';

export type ClientStatus = 'Nháp' | 'Chờ rà soát' | 'Đã gửi KH';

export type RegulatorKpiFocus = 'growth' | 'inflation' | 'fx';

export type CorridorSignal =
  | 'sbv-bill'
  | 'neutral'
  | 'omo-inject'
  | 'refinance-stress';

export type YieldCurveSignal = 'normal' | 'flat' | 'inverted';

export interface ChecklistItemDef {
  code: string;
  step: StepId;
  pillar: string;
  question: string;
  guidance: string;
  advisoryImplication: string;
}

export interface ChecklistAnswer {
  status: CheckStatus;
  signal: SignalRating;
  note: string;
}

export type ChecklistAnswerMap = Record<string, ChecklistAnswer>;

export interface MacroShiftState {
  adShift: -1 | 0 | 1;
  srasShift: -1 | 0 | 1;
  lrasShift: -1 | 0 | 1;
}

export interface WorkbenchDraft {
  id: string;
  date: string;
  inputType: InputCategory;
  eventTitle: string;
  eventSummary: string;
  macroAxis: MacroAxis;
  shifts: MacroShiftState;
  regulatorPriority?: RegulatorKpiFocus;
  corridorSignal?: CorridorSignal;
  yieldCurveState?: YieldCurveSignal;
  seasonOverride: EconomicSeason | 'auto';
  policyDirection: string;
  beneficiarySectors: string[];
  riskSectors: string[];
  equityAllocation: number;
  defensiveAllocation: number;
  marginGuidance: string;
  clientStatus: ClientStatus;
  answers: ChecklistAnswerMap;
  customBrief?: string;
}

export interface LogbookEntry {
  id: string;
  date: string;
  inputType: InputCategory;
  eventTitle: string;
  macroImpact: string;
  season: EconomicSeason;
  seasonLabel: string;
  policyDirection: string;
  beneficiarySectors: string;
  riskSectors: string;
  portfolioAndMargin: string;
  clientStatus: ClientStatus;
  netScore: number;
  completedCount: number;
  briefText: string;
  draftSnapshot?: WorkbenchDraft;
}

export interface PresetScenario {
  id: string;
  title: string;
  subtitle: string;
  inputType: InputCategory;
  date: string;
  eventSummary: string;
  macroAxis: MacroAxis;
  shifts: MacroShiftState;
  regulatorPriority?: RegulatorKpiFocus;
  corridorSignal?: CorridorSignal;
  yieldCurveState?: YieldCurveSignal;
  expectedSeason: EconomicSeason;
  policyDirection: string;
  beneficiarySectors: string[];
  riskSectors: string[];
  equityAllocation: number;
  defensiveAllocation: number;
  marginGuidance: string;
  prefilledAnswers: Partial<Record<string, Partial<ChecklistAnswer>>>;
}

export interface HistoricalPoint {
  period: string;
  value: number;
}

export interface ThresholdBand {
  label: string;
  min?: number;
  max?: number;
  line?: number;
  tone: 'safe' | 'watch' | 'alert';
}

export interface MacroIndicator {
  id: string;
  region: 'VN' | 'US';
  name: string;
  shortName: string;
  value: number;
  previousValue: number;
  unit: string;
  period: string;
  source: string;
  thresholdNote: string;
  worldBankCountry?: 'VNM' | 'USA';
  worldBankIndicator?: string;
  status: 'safe' | 'watch' | 'alert';
  history: HistoricalPoint[];
  annualHistory?: HistoricalPoint[];
  thresholds?: ThresholdBand[];
}

export interface SectorProfile {
  id: string;
  name: string;
  examples: string;
  favorableSeasons: EconomicSeason[];
  unfavorableSeasons: EconomicSeason[];
  favorableSignal: string;
  pressureSignal: string;
  advisoryNote: string;
}

export interface QuizQuestion {
  id: number;
  category: string;
  stage: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface DiscussionPrompt {
  id: number;
  title: string;
  prompt: string;
  keyPoints: string[];
}

export interface MonetaryReflexDrill {
  id: string;
  tag: string;
  situation: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuarterlyDrillCase {
  id: string;
  title: string;
  periodLabel: string;
  metrics: {
    gdpText: string;
    gdpArrow: 'up' | 'down' | 'flat';
    cpiText: string;
    cpiArrow: 'up' | 'down' | 'flat';
    rateText: string;
    rateArrow: 'up' | 'down' | 'flat';
    pmiValue: number;
    extraContext: string;
  };
  correctSeason: EconomicSeason;
  correctPosture: string;
  explanation: string;
}

export interface LearningStage {
  stage: number;
  title: string;
  subtitle: string;
  summary: string;
  keyTakeaway: string;
  topics: {
    heading: string;
    bullets: string[];
    formula?: string;
  }[];
}

export interface HistoricalCrisis {
  year: string;
  name: string;
  rootCause: string;
  impact: string;
  lesson: string;
}

export interface VietnamMilestone {
  period: string;
  title: string;
  summary: string;
}

export interface GlossaryItem {
  term: string;
  shortCode: string;
  stage: number;
  definition: string;
  brokerUsage: string;
}

export interface AiConfig {
  provider: 'gemini' | 'openai';
  apiKey: string;
  model: string;
}
