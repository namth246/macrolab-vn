import type {
  CorridorSignal,
  EconomicSeason,
  InputCategory,
  MacroAxis,
  MacroShiftState,
  RegulatorKpiFocus,
  YieldCurveSignal,
} from './macro';

export type RegimeFamilyId =
  | 'cycle'
  | 'supply_price'
  | 'credit_crisis'
  | 'structural_geo';

export type AssetStance = 'overweight' | 'neutral' | 'underweight';

export interface AssetPlaybookItem {
  asset: 'Cổ phiếu' | 'Trái phiếu dài hạn' | 'Vàng' | 'Tiền mặt' | 'Bất động sản';
  stance: AssetStance;
  note: string;
}

export interface MacroRegimeDef {
  id: string; // R01..R12
  code: string;
  family: RegimeFamilyId;
  familyLabel: string;
  name: string;
  englishName: string;
  seasonMapping: EconomicSeason;
  tagline: string;
  macroFingerprint: {
    gdp: string;
    cpi: string;
    rates: string;
    fxAndLiquidity: string;
  };
  adAsMechanism: string;
  shifts: MacroShiftState;
  policyReaction: string;
  equityImpact: string;
  assetPlaybook: AssetPlaybookItem[];
  winningSectors: string[];
  avoidSectors: string[];
  equityRange: string;
  marginRule: string;
  earlyWarningSignals: string[];
}

export interface HistoricalCaseStudy {
  id: string;
  regimeId: string; // links to R01..R12
  region: 'Việt Nam' | 'Quốc tế';
  period: string;
  title: string;
  shortSubtitle: string;
  /** Shown in Blind Simulator mode without revealing the year/name */
  blindBriefing: {
    clueMetrics: string[];
    headlineClue: string;
    questionAction: string;
    actionOptions: string[];
    correctActionIndex: number;
  };
  /** Revealed after grading or in Study mode */
  historicalContext: string;
  transmissionChain: string;
  actualMarketOutcome: string;
  brokerLesson: string;
  /** Pre-configured mapping so 1-click sends this case into A-Z Workbench */
  workbenchSeed: {
    inputType: InputCategory;
    macroAxis: MacroAxis;
    shifts: MacroShiftState;
    regulatorPriority: RegulatorKpiFocus;
    corridorSignal: CorridorSignal;
    yieldCurveState: YieldCurveSignal;
    equityAllocation: number;
    defensiveAllocation: number;
    policyDirection: string;
    marginGuidance: string;
  };
}

export interface AtlasPracticeProgress {
  completedCaseIds: string[];
  correctRegimeCount: number;
  correctActionCount: number;
  totalAttempts: number;
}
