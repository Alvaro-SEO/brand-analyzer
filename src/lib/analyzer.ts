export interface ReputationScore {
  overall: number;
  trust: number;
  visibility: number;
  sentiment: number;
  consistency: number;
  authority: number;
  differentiation: number;
}

export interface Territory {
  name: string;
  ownership: number;
  competitors: string[];
  opportunity: "alta" | "media" | "baja";
  description: string;
  actions: string[];
}

export interface Narrative {
  title: string;
  strength: number;
  alignment: "positiva" | "neutra" | "negativa";
  description: string;
  sources: string[];
  risk: string;
}

export interface AudienceInsight {
  segment: string;
  affinity: number;
  perception: string;
  channels: string[];
  opportunity: string;
}

export interface CompetitorPosition {
  name: string;
  reputationScore: number;
  mainTerritory: string;
  strength: string;
  weakness: string;
}

export interface ContentAnalysis {
  channel: string;
  effectiveness: number;
  toneMatch: number;
  recommendation: string;
}

export interface BrandHealth {
  score: number;
  trend: "ascendente" | "estable" | "descendente";
  summary: string;
  risks: string[];
  opportunities: string[];
}

export interface Recommendation {
  title: string;
  priority: "crítica" | "alta" | "media";
  timeframe: "corto plazo" | "medio plazo" | "largo plazo";
  description: string;
  kpis: string[];
}

export interface BrandAnalysis {
  reputation: ReputationScore;
  territories: Territory[];
  narratives: Narrative[];
  audienceInsights: AudienceInsight[];
  competitorMap: CompetitorPosition[];
  contentAnalysis: ContentAnalysis[];
  brandHealth: BrandHealth;
  recommendations: Recommendation[];
}

export interface FormData {
  name: string;
  email: string;
  role: string;
  brand: string;
  website: string;
  industry: string;
  companySize: string;
  targetAudience: string;
  competitors: string;
  brandValues: string;
  channels: string[];
  challenge: string;
}
