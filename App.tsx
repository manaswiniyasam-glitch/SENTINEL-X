
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { 
  BrainCircuit, AlertOctagon, Activity, Radio, 
  LayoutDashboard, Settings, Info, RefreshCw, Wifi, 
  Terminal, Zap, Crosshair, Cpu, Lock, ChevronRight, 
  Database, AlertCircle, Play, ShieldCheck, WifiOff,
  Brain, Eye, Shield, CheckCircle2, Waves, Radar,
  LockOpen
} from 'lucide-react';
import { Soldier, HealthStatus, RadioPacket, AIAnalysis, CorrelatedThreat } from './types';
import { INITIAL_SOLDIERS, VITALS_THRESHOLDS } from './constants';
import { analyzeTacticalData } from './services/geminiService';
import TacticalMap from './components/TacticalMap';
import VitalsPanel from './components/VitalsPanel';
import RadioLog from './components/RadioLog';
import SettingsPanel from './components/SettingsPanel';
import InfoOverlay from './components/InfoOverlay';
import GlobalVitals from './components/GlobalVitals';
import BioIntelPanel from './components/BioIntelPanel';

type ViewType = 'home' | 'dashboard' | 'vitals' | 'radio' | 'settings' | 'intel';

/**
 * SENTINEL-X: HYPER-REALISTIC DEFENSE EMBLEM
 */
const SentinelLogoFull = ({ className = "w-96 h-96", showText = true }: { className?: string, showText?: boolean }) => (
  <div className={`${className} flex flex-col items-center justify-center relative select-none pointer-events-none`}>
    <svg viewBox="0 0 800 800" className="w-full h-full drop-shadow-[0_0_120px_rgba(6,182,212,0.5)]">
      <defs>
        <filter id="f-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="10" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        <filter id="f-metal-bevel">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feSpecularLighting surfaceScale="5" specularConstant="1" specularExponent="30" lightingColor="#f1f5f9" in="blur" result="spec">
            <fePointLight x="-5000" y="-10000" z="20000" />
          </feSpecularLighting>
          <feComposite in="spec" in2="SourceGraphic" operator="in" result="specComp" />
          <feMerge>
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="specComp" />
          </feMerge>
        </filter>
        <linearGradient id="g-armor" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="40%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#000000" />
        </linearGradient>
        <linearGradient id="g-shield" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="50%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <radialGradient id="g-hologram" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g className="opacity-40">
        <circle cx="400" cy="400" r="390" fill="url(#g-hologram)" />
        <g className="origin-center animate-[spin_60s_linear_infinite]">
          <circle cx="400" cy="400" r="370" fill="none" stroke="#06b6d4" strokeWidth="0.5" strokeDasharray="2,15" />
          <circle cx="400" cy="400" r="350" fill="none" stroke="#06b6d4" strokeWidth="1" strokeDasharray="1,5" />
          {[0, 90, 180, 270].map(d => (
            <text key={d} x="400" y="35" transform={`rotate(${d}, 400, 400)`} fill="#06b6d4" fontSize="10" fontWeight="bold" textAnchor="middle" className="font-mono">{d}°</text>
          ))}
        </g>
        <g className="origin-center animate-[spin_10s_linear_infinite]">
          <path d="M400,50 A350,350 0 0,1 750,400" fill="none" stroke="#06b6d4" strokeWidth="10" opacity="0.1" />
          <line x1="400" y1="400" x2="400" y2="50" stroke="#06b6d4" strokeWidth="2" />
        </g>
      </g>
      <g className="opacity-50">
        <path d="M620,150 L680,180 L650,200 L665,230 L620,200 L575,230 L590,200 L560,180 Z" fill="#94a3b8" />
        <path d="M180,150 L120,180 L150,200 L135,230 L180,200 L225,230 L210,200 L240,180 Z" fill="#94a3b8" />
      </g>
      <g filter="url(#f-metal-bevel)">
        <path d="M400,30 L780,680 L20,680 Z" fill="none" stroke="url(#g-shield)" strokeWidth="20" strokeLinejoin="round" />
        <path d="M400,60 L740,650 L60,650 Z" fill="none" stroke="#334155" strokeWidth="1" opacity="0.3" />
        <path d="M380,30 L420,30 L400,80 Z" fill="url(#g-shield)" />
        <path d="M780,680 L730,680 L755,630 Z" fill="url(#g-shield)" />
        <path d="M20,680 L70,680 L45,630 Z" fill="url(#g-shield)" />
      </g>
      <g filter="url(#f-glow)">
        <path d="M250,580 L300,580 L315,540 L340,620 L355,580 L445,580 L460,560 L475,600 L490,580 L550,580" fill="none" stroke="#06b6d4" strokeWidth="3" opacity="0.8" />
        <g transform="translate(400, 630)">
          <rect x="-160" y="-25" width="320" height="50" rx="8" fill="#000" stroke="#06b6d4" strokeWidth="2" opacity="0.9" />
          <text x="0" y="8" fill="#06b6d4" fontSize="22" fontWeight="900" textAnchor="middle" className="font-mono tracking-[0.2em]">
            VITAL STATUS: <tspan fill="#22d3ee" className="animate-pulse">SECURE</tspan>
          </text>
          <g transform="translate(-180, 0)">
            <circle cx="0" cy="0" r="15" fill="#06b6d4" opacity="0.1" className="animate-ping" />
            <circle cx="0" cy="0" r="5" fill="#22d3ee" />
          </g>
        </g>
        <text x="120" y="600" fill="#06b6d4" fontSize="10" fontWeight="black" className="font-mono opacity-60">BIO_FILTER: PASS</text>
        <text x="680" y="600" fill="#06b6d4" fontSize="10" fontWeight="black" className="font-mono opacity-60 text-right">RF_LINK: MAX</text>
      </g>
      <g transform="translate(400, 380)">
        <path d="M-150,50 Q-150,-240 0,-240 Q150,-240 150,50 L150,150 Q150,230 0,230 Q-150,230 -150,150 Z" fill="url(#g-armor)" stroke="#475569" strokeWidth="6" />
        <path d="M-150,20 L-180,80 L-150,130" fill="#1e293b" stroke="#334155" strokeWidth="3" />
        <path d="M150,20 L180,80 L150,130" fill="#1e293b" stroke="#334155" strokeWidth="3" />
        <path d="M-80,-240 L-40,-260 L40,-260 L80,-240" fill="#020617" stroke="#475569" strokeWidth="2" />
        <g filter="url(#f-glow)">
          <path d="M-125,-35 Q0,-75 125,-35 L125,55 Q0,95 -125,55 Z" fill="#06b6d4" className="animate-pulse" />
          <path d="M-115,-25 Q0,-65 115,-25 L115,45 Q0,85 -115,45 Z" fill="#e0f2fe" opacity="0.3" />
          <rect x="-105" y="10" width="210" height="2" fill="#fff" opacity="0.6" className="animate-[scanline_2s_linear_infinite]" />
        </g>
        <path d="M-70,140 L70,140 L60,215 L-60,215 Z" fill="#020617" stroke="#334155" strokeWidth="4" />
        <g opacity="0.6">
          <line x1="-45" y1="160" x2="45" y2="160" stroke="#06b6d4" strokeWidth="4" />
          <line x1="-40" y1="180" x2="40" y2="180" stroke="#06b6d4" strokeWidth="4" />
          <line x1="-35" y1="200" x2="35" y2="200" stroke="#06b6d4" strokeWidth="4" />
        </g>
      </g>
    </svg>
    {showText && (
      <div className="mt-12 text-center animate-[fade-in-up_2s_ease-out_forwards]">
        <h1 className="text-[7rem] font-mono font-black tracking-[-0.08em] text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-300 to-slate-800 uppercase drop-shadow-[0_0_40px_rgba(6,182,212,0.7)]">
          SENTINEL<span className="text-[#06b6d4] drop-shadow-[0_0_20px_rgba(6,182,212,1)]">-</span>X
        </h1>
        <p className="mt-6 text-[#06b6d4] font-mono font-bold tracking-[0.08em] text-xl uppercase opacity-95 drop-shadow-[0_0_25px_rgba(6,182,212,0.8)]">
          Predictive Soldier Health & Battlefield Risk Intelligence
        </p>
      </div>
    )}
  </div>
);

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [showInfo, setShowInfo] = useState(false);
  const [soldiers, setSoldiers] = useState<Soldier[]>(INITIAL_SOLDIERS);
  const [selectedSoldierId, setSelectedSoldierId] = useState<string | undefined>(INITIAL_SOLDIERS[0].id);
  const [radioPackets, setRadioPackets] = useState<RadioPacket[]>([]);
  const [aiAnalysis, setAiAnalysis] = useState<AIAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [refreshCooldown, setRefreshCooldown] = useState(0);
  const [missionTime, setMissionTime] = useState(0);
  const [thresholds, setThresholds] = useState(VITALS_THRESHOLDS);
  const [bootSequence, setBootSequence] = useState(0);
  const [demoMode, setDemoMode] = useState(false);
  const [isThrottled, setIsThrottled] = useState(false);
  const [advancedView, setAdvancedView] = useState(false);

  const selectedSoldier = soldiers.find(s => s.id === selectedSoldierId);

  const correlatedThreats = useMemo((): CorrelatedThreat[] => {
    const threats: CorrelatedThreat[] = [];
    const units: string[] = Array.from(new Set(soldiers.map(s => s.unit)));
    units.forEach((unit: string) => {
      const unitSoldiers = soldiers.filter(s => s.unit === unit);
      const criticalGasCount = unitSoldiers.filter(s => s.environment.toxicGas > thresholds.toxicGas.max * 0.8).length;
      if (criticalGasCount >= 2) {
        threats.push({
          unit,
          threatType: 'BIO-CHEMICAL CLUSTER',
          severity: 'HIGH',
          evidence: `Multi-asset toxicity in ${unit}.`
        });
      }
    });
    return threats;
  }, [soldiers, thresholds]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMissionTime(prev => prev + 1);
      setSoldiers(currentSoldiers => currentSoldiers.map(soldier => {
          let noise = { hr: (Math.random() * 2 - 1), temp: (Math.random() * 0.1 - 0.05), o2: (Math.random() * 0.4 - 0.2), gas: (Math.random() * 0.02) };
          if (demoMode && soldier.unit === 'Alpha-9') { noise.gas = 0.25; noise.o2 = -0.22; noise.hr = 2.0; }
          const newVitals = {
            heartRate: soldier.vitals.heartRate + noise.hr,
            temperature: soldier.vitals.temperature + noise.temp,
            spo2: Math.min(100, Math.max(75, soldier.vitals.spo2 + noise.o2)),
            respiration: soldier.vitals.respiration + (Math.random() * 1 - 0.5)
          };
          let newEnv = { ...soldier.environment, toxicGas: Math.max(0, soldier.environment.toxicGas + noise.gas), oxygen: Math.min(21, Math.max(12, soldier.environment.oxygen + noise.o2)) };
          let status = HealthStatus.OPTIMAL;
          if (newVitals.heartRate > thresholds.heartRate.max || newVitals.spo2 < thresholds.spo2.min || newEnv.toxicGas > thresholds.toxicGas.max) status = HealthStatus.CRITICAL;
          else if (newVitals.heartRate > thresholds.heartRate.max * 0.85 || newVitals.spo2 < thresholds.spo2.min + 3 || newEnv.toxicGas > thresholds.toxicGas.max * 0.4) status = HealthStatus.WARNING;
          
          const now = Date.now();
          const packet: RadioPacket = { 
            id: `PKT-${now}-${soldier.id}`, 
            timestamp: new Date(now).toLocaleTimeString(), 
            realTimestamp: now,
            sourceId: soldier.id, 
            unit: soldier.unit,
            raw: `0x${Math.floor(Math.random() * 0xFFFFFF).toString(16).toUpperCase()}`, 
            decoded: { hr: Math.round(newVitals.heartRate), o2: Math.round(newVitals.spo2), temp: newVitals.temperature.toFixed(1), gas: newEnv.toxicGas.toFixed(2) } 
          };
          setRadioPackets(prev => [packet, ...prev].slice(0, 100));
          return { ...soldier, vitals: newVitals, environment: newEnv, status, lastUpdated: now };
        })
      );
    }, 3000);
    return () => clearInterval(interval);
  }, [thresholds, demoMode]);

  useEffect(() => {
    if (currentView === 'home') {
      const timer = setInterval(() => setBootSequence(s => (s < 100 ? s + 1 : 100)), 35);
      return () => clearInterval(timer);
    }
  }, [currentView]);

  const triggerAIAnalysis = useCallback(async (isManual = false) => {
    if (isAnalyzing || (isManual && refreshCooldown > 0)) return;
    setIsAnalyzing(true);
    try {
      const result = await analyzeTacticalData(soldiers);
      setAiAnalysis(result);
      if (result.summary.includes("QUOTA")) {
        setIsThrottled(true);
        setTimeout(() => setIsThrottled(false), 300000);
      } else {
        setIsThrottled(false);
      }
    } catch (error) {
      console.error("AI Analysis Failure:", error);
    } finally {
      setIsAnalyzing(false);
      if (isManual) {
        setRefreshCooldown(30);
        const cdInt = setInterval(() => setRefreshCooldown(c => {
          if (c <= 1) { clearInterval(cdInt); return 0; }
          return c - 1;
        }), 1000);
      }
    }
  }, [soldiers, isAnalyzing, refreshCooldown]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isThrottled) triggerAIAnalysis();
    }, 120000);
    triggerAIAnalysis();
    return () => clearInterval(interval);
  }, [triggerAIAnalysis, isThrottled]);

  const handleAddSoldier = (newSoldier: Soldier) => {
    setSoldiers(prev => [...prev, newSoldier]);
  };

  const renderDashboard = () => (
    <div className="flex-1 flex flex-col gap-4 p-4 overflow-y-auto custom-scrollbar bg-[#000000]">
      <div className="h-6 bg-slate-900/50 border-y border-slate-800 flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center">
          <Database size={12} className="text-slate-600 mr-2" />
          <span className="text-[9px] font-black text-slate-600 uppercase tracking-[0.3em]">
            SYSTEM_LINK: ENCRYPTED // MISSION_TIME: {missionTime}S
          </span>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setAdvancedView(!advancedView)}
            className={`flex items-center gap-2 px-3 py-0.5 rounded border transition-all text-[8px] font-black uppercase ${advancedView ? 'bg-cyan-900/40 border-cyan-500 text-cyan-400' : 'bg-slate-900 border-slate-700 text-slate-500 hover:text-slate-300'}`}
          >
            <Eye size={10} /> Advanced View {advancedView ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>

      <div className="flex-[6] grid grid-cols-12 gap-4 min-h-[500px]">
        <div className="col-span-9 tactical-border rounded-xl overflow-hidden shadow-2xl relative bg-black">
          <div className="module-label">MOD_GEO_MAP</div>
          <div className="absolute top-0 left-0 right-0 h-10 bg-black/90 border-b border-cyan-500/20 px-5 flex items-center justify-between z-40 glass-panel">
            <div className="flex items-center gap-3">
              <Crosshair size={16} className="text-cyan-400" />
              <span className="text-xs font-mono font-black text-slate-100 uppercase tracking-[0.4em]">FORCE_GRID_LAYER</span>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <ShieldCheck size={12} className="text-emerald-500" />
                <span className="text-[9px] font-mono text-emerald-500 font-bold uppercase tracking-widest">SEC_PROTOCOL_X</span>
              </div>
            </div>
          </div>
          <div className="h-full w-full pt-10">
            <TacticalMap soldiers={soldiers} onSelectSoldier={setSelectedSoldierId} selectedId={selectedSoldierId} />
          </div>
        </div>

        <div className="col-span-3 flex flex-col gap-4 overflow-hidden min-h-0">
          <div className="flex-1 tactical-border rounded-xl overflow-hidden flex flex-col shadow-xl bg-slate-900/40">
            <div className="module-label">MOD_BIO_UNIT</div>
            <div className="h-10 bg-black/95 border-b border-cyan-500/20 px-4 flex items-center shrink-0 glass-panel">
              <Activity size={14} className="text-cyan-400 mr-2" />
              <span className="text-[10px] font-mono font-black text-slate-300 uppercase tracking-widest">UNIT_TELEMETRY</span>
            </div>
            <div className="flex-1 overflow-y-auto custom-scrollbar">
              {selectedSoldier ? <VitalsPanel soldier={selectedSoldier} advanced={advancedView} /> : <div className="h-full flex items-center justify-center text-slate-700 p-6 opacity-30 italic text-[8px]">Select Operative</div>}
            </div>
          </div>

          {(correlatedThreats.length > 0 || soldiers.some(s => s.status === HealthStatus.CRITICAL)) && (
            <div className="bg-red-950/40 border border-red-500/50 p-4 rounded-xl flex items-center gap-4 animate-subtle-pulse border-l-[6px]">
              <AlertOctagon size={32} className="text-red-500 flex-shrink-0" />
              <div className="overflow-hidden">
                <h4 className="text-[11px] font-black text-red-500 uppercase tracking-widest">PRIORITY_ALERT</h4>
                <p className="text-[10px] text-slate-300 leading-tight font-mono">Biometric threshold breach detected.</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex-[3] grid grid-cols-1 lg:grid-cols-2 gap-4 min-h-[350px]">
        <div className="tactical-border rounded-xl flex flex-col overflow-hidden shadow-2xl bg-[#000000] border-purple-500/30 relative">
          <div className="module-label">MOD_PREDICTIVE_INTEL</div>
          <div className="h-10 bg-black/95 border-b border-purple-900/40 px-5 flex items-center justify-between shrink-0 glass-panel">
            <div className="flex items-center gap-3">
              <BrainCircuit size={16} className="text-purple-400" />
              <span className="text-[11px] font-black text-slate-200 uppercase tracking-[0.3em]">NEURAL_THREAT_ANALYSIS</span>
            </div>
          </div>
          <div className="flex-1 flex gap-8 p-6 overflow-hidden mt-1">
            <div className="w-[110px] shrink-0 flex flex-col items-center justify-center border-r border-slate-800 pr-8">
              <span className="text-[8px] text-slate-500 uppercase font-black tracking-widest mb-2">Threat Index</span>
              <div className={`text-6xl font-mono font-black ${aiAnalysis?.riskScore && aiAnalysis.riskScore > 60 ? 'text-red-500' : 'text-cyan-400'} tracking-tighter drop-shadow-[0_0_15px_rgba(6,182,212,0.3)]`}>
                {aiAnalysis?.riskScore || '--'}
              </div>
            </div>
            <div className="flex-1 flex flex-col gap-3 overflow-y-auto pr-2 custom-scrollbar">
              <div className="bg-black border border-cyan-900/20 p-3 rounded-lg">
                <p className="text-[10px] text-slate-300 font-mono leading-relaxed italic">"{aiAnalysis?.summary || "Analyzing non-local drift patterns..."}"</p>
              </div>
              <div className="grid grid-cols-1 gap-1.5">
                {aiAnalysis?.recommendations.slice(0, 3).map((rec, i) => (
                  <div key={i} className="text-[9px] text-emerald-400/90 flex items-start gap-2 bg-emerald-500/5 p-2 border border-emerald-500/10 rounded-lg">
                    <Zap size={10} className="mt-0.5 shrink-0" />
                    <span className="font-mono uppercase tracking-tight">{rec}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="tactical-border rounded-xl flex flex-col overflow-hidden shadow-2xl bg-[#000000] border-cyan-500/30 min-h-0">
          <div className="module-label">MOD_RF_LOGS</div>
          <div className="h-10 bg-black/95 border-b border-cyan-900/40 px-5 flex items-center justify-between shrink-0 glass-panel">
            <div className="flex items-center gap-3 text-cyan-400">
              <Radio size={16} />
              <span className="text-[11px] font-black uppercase tracking-[0.3em]">ENCRYPTED_SIGNAL_STREAM</span>
            </div>
          </div>
          <div className="flex-1 overflow-hidden min-h-0">
            <RadioLog packets={radioPackets.slice(0, 20)} advanced={advancedView} />
          </div>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (currentView) {
      case 'home': return (
        <div className="flex-1 flex flex-col items-center justify-center relative overflow-hidden bg-black px-10 text-center w-full h-full">
          <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#06b6d4 1px, transparent 1px), linear-gradient(90deg, #06b6d4 1px, transparent 1px)', backgroundSize: '120px 120px' }}></div>
          <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/10 via-transparent to-transparent pointer-events-none"></div>
          <div className="absolute w-[150vw] h-[150vw] bg-[conic-gradient(from_0deg,transparent,rgba(6,182,212,0.1))] origin-center animate-[spin_15s_linear_infinite] pointer-events-none opacity-20"></div>

          <div className="relative z-10 flex flex-col items-center w-full">
            {/* BOOT SEQUENCE & AUTHORIZATION - PLACED AT THE TOP */}
            <div className="absolute top-10 left-0 right-0 flex flex-col items-center z-50">
              <div className="w-full max-w-[38rem] h-1.5 bg-slate-900/50 rounded-full overflow-hidden border border-cyan-900/20 shadow-[0_0_40px_rgba(0,0,0,1)]">
                <div className="h-full bg-gradient-to-r from-cyan-800 via-cyan-400 to-cyan-800 transition-all duration-100 shadow-[0_0_60px_rgba(6,182,212,0.8)]" style={{ width: `${bootSequence}%` }}></div>
              </div>
              
              <div className="mt-4 flex flex-col items-center gap-2">
                <div className="flex items-center gap-4 text-cyan-500/50 font-mono text-[11px] uppercase tracking-[1.4em] font-black">
                  <span className="animate-pulse">INITIALIZING_ENCRYPTED_SIGNAL_GRID</span>
                  <span className="text-cyan-400">[{bootSequence.toString().padStart(3, '0')}%]</span>
                </div>
                <div className="text-[9px] text-slate-700 font-mono tracking-widest uppercase opacity-40">
                  DEFENCE_RADIO_PROTOCOLS: READY // AES_256: SECURE // BIO_SCAN: ONLINE
                </div>
              </div>

              {bootSequence === 100 && (
                <button 
                  onClick={() => setCurrentView('dashboard')} 
                  className="mt-10 px-24 py-8 border-[3px] border-cyan-500 bg-black/80 backdrop-blur-md text-cyan-400 font-black font-mono text-3xl tracking-[0.5em] hover:bg-cyan-500 hover:text-black hover:shadow-[0_0_100px_rgba(6,182,212,1)] transition-all rounded-lg shadow-[0_0_150px_rgba(6,182,212,0.6)] animate-pulse uppercase group flex items-center gap-6"
                >
                  <LockOpen size={32} className="group-hover:rotate-12 transition-transform" />
                  <span className="group-hover:translate-x-2 transition-transform block">AUTHORIZE_ACCESS</span>
                  <ChevronRight size={32} className="group-hover:translate-x-4 transition-transform" />
                </button>
              )}
            </div>

            {/* LOGO - CENTERED */}
            <SentinelLogoFull className="w-[60vw] h-[60vw] max-w-[38rem] max-h-[38rem] mt-32 drop-shadow-[0_0_150px_rgba(6,182,212,0.4)]" />
          </div>
        </div>
      );
      case 'dashboard': return renderDashboard();
      case 'vitals': return <GlobalVitals soldiers={soldiers} onSelect={(id) => { setSelectedSoldierId(id); setCurrentView('dashboard'); }} onAddSoldier={handleAddSoldier} advanced={advancedView} />;
      case 'intel': return <BioIntelPanel soldiers={soldiers} />;
      case 'radio': return <div className="flex-1 p-6 bg-black overflow-hidden"><RadioLog packets={radioPackets} fullHeight advanced={advancedView} /></div>;
      case 'settings': return <SettingsPanel thresholds={thresholds} onUpdate={(newT) => { setThresholds(newT); setCurrentView('dashboard'); }} />;
      default: return renderDashboard();
    }
  };

  return (
    <div className="flex h-screen w-full bg-[#000000] text-slate-100 overflow-hidden relative font-mono selection:bg-cyan-500/30">
      <div className="scanline"></div>
      {showInfo && <InfoOverlay onClose={() => setShowInfo(false)} />}
      
      {currentView !== 'home' && (
        <aside className="w-24 flex flex-col items-center py-10 bg-black border-r border-cyan-900/30 z-50 shadow-[5px_0_100px_rgba(0,0,0,1)]">
          {/* LOGO AREA - FIXED AT TOP */}
          <div className="mb-10 px-2">
            <div className={`w-20 h-20 bg-cyan-500/5 border border-cyan-500/30 rounded-2xl flex items-center justify-center cursor-pointer transition-all hover:bg-cyan-500/20 hover:border-cyan-400 ${currentView === 'home' ? 'bg-cyan-500/20 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.2)]' : ''}`} onClick={() => setCurrentView('home')}>
              <SentinelLogoFull className="w-16 h-16" showText={false} />
            </div>
          </div>

          {/* NAVIGATION AREA - SCROLLABLE SECTION */}
          <nav className="flex-1 w-full overflow-y-auto custom-scrollbar px-2 flex flex-col gap-8 pb-10">
            <SidebarButton active={currentView === 'dashboard'} onClick={() => setCurrentView('dashboard')} icon={<LayoutDashboard size={36} />} label="CMD" />
            <SidebarButton active={currentView === 'vitals'} onClick={() => setCurrentView('vitals')} icon={<Activity size={36} />} label="BIO" />
            <SidebarButton active={currentView === 'intel'} onClick={() => setCurrentView('intel')} icon={<Brain size={36} />} label="INTEL" />
            <SidebarButton active={currentView === 'radio'} onClick={() => setCurrentView('radio')} icon={<Radio size={36} />} label="SIGNAL" />
            <SidebarButton active={currentView === 'settings'} onClick={() => setCurrentView('settings')} icon={<Settings size={36} />} label="CONFIG" />
          </nav>

          {/* INFO BUTTON - FIXED AT BOTTOM */}
          <div className="mt-auto pt-4">
            <button onClick={() => setShowInfo(true)} className="p-4 text-slate-700 hover:text-cyan-400 transition-colors group">
              <Info size={36} className="group-hover:scale-110 transition-transform" />
            </button>
          </div>
        </aside>
      )}

      <main className="flex-1 flex flex-col h-full overflow-hidden">
        {currentView !== 'home' && (
          <header className="h-24 flex items-center justify-between px-12 border-b border-cyan-900/30 bg-black z-50 glass-panel">
            <div className="flex items-center gap-14">
              <div className="p-2 bg-cyan-500/5 border border-cyan-500/30 rounded-2xl cursor-pointer" onClick={() => setCurrentView('home')}>
                <SentinelLogoFull className="w-20 h-20" showText={false} />
              </div>
              <div className="flex flex-col">
                <h1 className="text-5xl font-black tracking-[0.8em] text-white uppercase drop-shadow-[0_0_40px_rgba(6,182,212,0.7)]">SENTINEL-X</h1>
                <p className="text-[14px] text-cyan-600 font-black uppercase tracking-[0.9em] opacity-80">Predictive Force Health Intelligence Center</p>
              </div>
            </div>
            <div className="flex items-center gap-20">
              <Stat label="MISSION_CLOCK" value={`${Math.floor(missionTime / 60).toString().padStart(2, '0')}:${(missionTime % 60).toString().padStart(2, '0')}`} />
              <Stat label="BANDWIDTH" value="433.92 MHz" color="text-emerald-500" />
              <Stat label="OPERATIVES" value={`${soldiers.length} ACTIVE`} color="text-cyan-400" />
            </div>
          </header>
        )}
        {renderContent()}
      </main>
    </div>
  );
};

const SidebarButton = ({ active, onClick, icon, label }: any) => (
  <button onClick={onClick} className="flex flex-col items-center gap-2 group relative w-full">
    <div className={`p-4 transition-all rounded-2xl border w-full flex items-center justify-center ${active ? 'text-cyan-400 bg-cyan-500/15 border-cyan-500/50 shadow-[0_0_40px_rgba(6,182,212,0.3)]' : 'text-slate-700 hover:text-slate-300 border-transparent hover:bg-slate-900/60'}`}>
      {icon}
    </div>
    <span className={`text-[11px] font-black uppercase tracking-[0.5em] ${active ? 'text-cyan-500' : 'text-slate-800'}`}>{label}</span>
  </button>
);

const Stat = ({ label, value, color = "text-slate-200" }: any) => (
  <div className="flex flex-col items-end">
    <span className="text-slate-600 tracking-[0.5em] text-[13px] font-black">{label}</span>
    <span className={`${color} font-black text-[30px] tracking-tight`}>{value}</span>
  </div>
);

export default App;
