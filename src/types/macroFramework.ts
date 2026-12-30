export type SignalStatus = 'positive' | 'neutral' | 'red_flag';

export type PolicyRegimeId =
  | 'easing'
  | 'narrow_balance_fiscal'
  | 'tightening'
  | 'defensive_bottom';

export type SectorBucket = 'priority' | 'selective' | 'cautious';

export type MacroAxisId = 'external' | 'monetary' | 'real';

export type TransmissionChannel = 'top_line' | 'margin' | 'valuation';

export interface MacroIndicator {
  id: string;
  axis: MacroAxisId;
  name: string;
  value: string;
  status: SignalStatus;
  expectationGap: string; // Độ lệch so với kỳ vọng
  redFlagHint?: string;
}

export interface PolicyRegimeDef {
  id: PolicyRegimeId;
  order: number;
  title: string;
  shortTitle: string;
  signals: string;
  tools: string;
  epsPeImpact: string;
  tone: 'spring' | 'summer' | 'stagflation' | 'winter';
}

export interface TransmissionVariableDef {
  id: string;
  name: string;
  channels: TransmissionChannel[];
  channelSummary: string;
  beneficiaries: string;
  pressured: string;
  defaultNote: string;
}

export interface SectorAllocation {
  id: string;
  name: string;
  bucket: SectorBucket;
  transmissionNote: string;
  stockCriteria: string;
  isCustom?: boolean;
}

export interface DevilsAdvocateCheck {
  pricedInCheck: string;
  sellVsBuyGap: string;
  invalidationTrigger: string;
}

export interface MacroThesisRecord {
  id: string;
  period: string; // e.g. "12/2026"
  updatedAt: string;
  indicators: MacroIndicator[];
  keyDriver: string;
  keyBottleneck: string;
  policyRegime: PolicyRegimeId;
  policyForecast: string;
  activeTransmissionIds: string[];
  transmissionNotes: Record<string, string>;
  sectors: SectorAllocation[];
  devilsAdvocate: DevilsAdvocateCheck;
  baseScenarioNote?: string;
  riskScenarioNote?: string;
}
