
import { Soldier, HealthStatus } from './types';

export const INITIAL_SOLDIERS: Soldier[] = [
  {
    id: 'S-9F2A-X1',
    name: 'J. Miller',
    rank: 'SGT',
    unit: 'Alpha-9',
    position: { x: 25, y: 30 },
    vitals: { heartRate: 72, temperature: 36.6, spo2: 98, respiration: 14 },
    environment: { oxygen: 20.9, toxicGas: 0.0, ambientTemp: 24.0 },
    status: HealthStatus.OPTIMAL,
    lastUpdated: Date.now(),
    baselineStatus: 'LEARNED',
    lastBaselineUpdate: '12 hrs ago'
  },
  {
    id: 'S-9F2A-X2',
    name: 'K. Chen',
    rank: 'CPL',
    unit: 'Alpha-9',
    position: { x: 45, y: 22 },
    vitals: { heartRate: 85, temperature: 37.1, spo2: 97, respiration: 16 },
    environment: { oxygen: 20.8, toxicGas: 0.1, ambientTemp: 23.5 },
    status: HealthStatus.OPTIMAL,
    lastUpdated: Date.now(),
    baselineStatus: 'LEARNED',
    lastBaselineUpdate: '14 hrs ago'
  },
  {
    id: 'S-9F2A-X3',
    name: 'R. Davis',
    rank: 'PVT',
    unit: 'Alpha-9',
    position: { x: 38, y: 55 },
    vitals: { heartRate: 110, temperature: 38.2, spo2: 94, respiration: 22 },
    environment: { oxygen: 18.5, toxicGas: 0.8, ambientTemp: 28.0 },
    status: HealthStatus.WARNING,
    lastUpdated: Date.now(),
    baselineStatus: 'LEARNING',
    lastBaselineUpdate: '2 hrs ago'
  },
  {
    id: 'S-7B4C-Y1',
    name: 'M. Lopez',
    rank: 'LT',
    unit: 'Bravo-3',
    position: { x: 80, y: 75 },
    vitals: { heartRate: 68, temperature: 36.5, spo2: 99, respiration: 12 },
    environment: { oxygen: 21.0, toxicGas: 0.0, ambientTemp: 22.0 },
    status: HealthStatus.OPTIMAL,
    lastUpdated: Date.now(),
    baselineStatus: 'LEARNED',
    lastBaselineUpdate: '24 hrs ago'
  },
  {
    id: 'S-7B4C-Y2',
    name: 'A. Volkov',
    rank: 'SGT',
    unit: 'Bravo-3',
    position: { x: 85, y: 68 },
    vitals: { heartRate: 75, temperature: 36.7, spo2: 98, respiration: 15 },
    environment: { oxygen: 20.9, toxicGas: 0.0, ambientTemp: 22.5 },
    status: HealthStatus.OPTIMAL,
    lastUpdated: Date.now(),
    baselineStatus: 'LEARNED',
    lastBaselineUpdate: '18 hrs ago'
  }
];

export const VITALS_THRESHOLDS = {
  heartRate: { min: 50, max: 120 },
  temperature: { min: 35.0, max: 38.5 },
  spo2: { min: 90, max: 100 },
  oxygen: { min: 19.0, max: 21.5 },
  toxicGas: { max: 1.0 }
};
