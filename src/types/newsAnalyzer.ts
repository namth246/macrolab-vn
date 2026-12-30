import type { EconomicSeason, MacroAxis, MacroShiftState } from './macro';
import type { MacroAxisId, PolicyRegimeId } from './macroFramework';

export type NewsImportance = 'noise' | 'watch' | 'inflection';
export type NewsSentiment = 'positive' | 'neutral' | 'negative';
export type NewsHorizon = 'short_term' | 'medium_term' | 'structural';
export type AnalysisEngineMode = 'local' | 'ai';

export interface FetchedArticle {
  url: string;
  title: string;
  source: string;
  publishedAt: string;
  description: string;
  content: string;
  wordCount: number;
}

export interface NewsTransmissionItem {
  channelLabel: string;
  detail: string;
}

export interface NewsAnalysisResult {
  id: string;
  analyzedAt: string;
  engineMode: AnalysisEngineMode;
  aiModelUsed?: string;
  fallbackReason?: string;
  article: FetchedArticle;
  headlineSummary: string;
  importance: NewsImportance;
  sentiment: NewsSentiment;
  horizon: NewsHorizon;
  axesImpacted: MacroAxisId[];
  indicatorIdsImpacted: string[];
  redFlagsTriggered: string[];
  keyMetricsExtracted: string[];
  adAsAssessment: {
    macroAxis: MacroAxis;
    shifts: MacroShiftState;
    suggestedSeason: EconomicSeason;
    seasonImplication: string;
    explanation: string;
  };
  policyRegimeAssessment: {
    suggestedRegime: PolicyRegimeId;
    epsImpact: string;
    peImpact: string;
    policyNote: string;
  };
  transmissionIds: string[];
  transmissionDetails: NewsTransmissionItem[];
  sectorImpact: {
    priority: string[];
    selective: string[];
    cautious: string[];
  };
  devilsAdvocate: {
    pricedInQuestion: string;
    nextTrigger: string;
  };
  actionConclusion: string;
}

export interface NewsPresetSample {
  id: string;
  badge: string;
  article: FetchedArticle;
}
