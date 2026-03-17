
export enum HealthStatus {
  OPTIMAL = 'OPTIMAL',
  WARNING = 'WARNING',
  CRITICAL = 'CRITICAL',
  UNKNOWN = 'UNKNOWN'
}

export enum ThreatType {
  NONE = 'NONE',
  BIOLOGICAL = 'BIOLOGICAL',
  CHEMICAL = 'CHEMICAL',
  LOW_OXYGEN = 'LOW_OXYGEN',
  THERMAL = 'THERMAL'
}

export interface SoldierMetrics {
  heartRate: number;
  temperature: number;
  spo2: number;
  respiration: number;
}

export interface EnvMetrics {
  oxygen: number;
  toxicGas: number;
  ambientTemp: number;
}

export interface Soldier {
  id: string;
  name: string;
  rank: string;
  unit: string;
  position: { x: number; y: number };
  vitals: SoldierMetrics;
  environment: EnvMetrics;
  status: HealthStatus;
  lastUpdated: number;
  // New baseline tracking fields
  baselineStatus: 'LEARNED' | 'LEARNING' | 'STALE';
  lastBaselineUpdate: string;
}

export interface RadioPacket {
  id: string;
  timestamp: string;
  realTimestamp: number; // For accurate time range filtering
  sourceId: string;
  unit?: string; // To support squad filtering
  raw: string;
  decoded: any;
}

export interface AIAnalysis {
  riskScore: number;
  summary: string;
  recommendations: string[];
  threatAssessment: string;
  source: 'AI' | 'LOCAL';
}

export interface BioRiskForecast {
  anomalyLevel: number; // 0-100
  potentialAgent: string;
  confidence: number;
  affectedSectors: string[];
  earlyWarningSigns: string[];
  projectedImpact: 'LOW' | 'MEDIUM' | 'HIGH';
  spreadProbability: number;
  // Quantum-Inspired Intelligence Layer Extension
  quantumState?: {
    superpositionAgents: { name: string; probability: number }[];
    uncertaintyCoefficient: number; // 0.0 to 1.0 (Entropy)
    interferencePattern: number[]; // Probabilistic wave interference data
    entanglementScore: number; // Unit-wide non-local correlation score
    stateDecoherence: boolean; // True if signals are too noisy for high-confidence prediction
  };
}

export interface CorrelatedThreat {
  unit: string;
  threatType: string;
  severity: 'MEDIUM' | 'HIGH';
  evidence: string;
}
