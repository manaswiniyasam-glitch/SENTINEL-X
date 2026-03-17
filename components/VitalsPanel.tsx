
import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { Soldier, HealthStatus } from '../types';
import { Heart, Thermometer, Wind, AlertTriangle, Activity, Info, ChevronDown, ChevronUp, Clock, Target, Cpu, Binary, BrainCircuit, Sparkles, Layers, X } from 'lucide-react';

interface VitalsPanelProps {
  soldier: Soldier;
  advanced?: boolean;
}

const VitalsPanel: React.FC<VitalsPanelProps> = ({ soldier, advanced }) => {
  const [showExplain, setShowExplain] = useState(false);
  const [activeTab, setActiveTab] = useState<'vitals' | 'prediction'>('vitals');
  const [showRawData, setShowRawData] = useState(false);

  const chartData = Array.from({ length: 10 }).map((_, i) => ({
    time: i,
    hr: soldier.vitals.heartRate + (Math.random() * 10 - 5),
    o2: soldier.vitals.spo2 + (Math.random() * 2 - 1),
  }));

  const getStatusColor = (status: HealthStatus) => {
    switch (status) {
      case HealthStatus.OPTIMAL: return 'text-green-400';
      case HealthStatus.WARNING: return 'text-yellow-400';
      case HealthStatus.CRITICAL: return 'text-red-400';
      default: return 'text-slate-400';
    }
  };

  const alertDetails = soldier.status !== HealthStatus.OPTIMAL ? {
    triggers: [
      ...(soldier.vitals.heartRate > 120 ? [{ label: "Tachycardia", val: `${Math.round(soldier.vitals.heartRate)} BPM`, limit: ">120" }] : []),
      ...(soldier.vitals.spo2 < 90 ? [{ label: "Hypoxia", val: `${Math.round(soldier.vitals.spo2)}%`, limit: "<90%" }] : []),
      ...(soldier.environment.toxicGas > 0.5 ? [{ label: "Toxicity", val: `${soldier.environment.toxicGas.toFixed(2)} ppm`, limit: ">0.50" }] : []),
    ],
    riskLevel: soldier.status === HealthStatus.CRITICAL ? "CRITICAL_THREAT" : "OPERATIONAL_WARNING",
    duration: "Persistent (>30s)",
    source: "LOCAL_VALIDATION_LAYER"
  } : null;

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-5 flex flex-col gap-5 relative">
      {/* Header Info */}
      <div className="flex justify-between items-start">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl font-black text-white flex items-center gap-2 tracking-tight">
            <Activity size={20} className="text-cyan-500" />
            {soldier.rank} {soldier.name}
          </h2>
          <div className="flex items-center gap-3">
            <span className="text-[10px] text-cyan-400 font-mono font-bold tracking-widest bg-cyan-950/30 px-2 py-0.5 rounded border border-cyan-500/20">{soldier.id}</span>
            <span className="text-[10px] text-slate-500 font-mono tracking-widest">{soldier.unit}</span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-2">
          <div className={`px-2 py-1 rounded text-[9px] font-black uppercase border ${getStatusColor(soldier.status).replace('text', 'border')} ${getStatusColor(soldier.status)} bg-black/40`}>
            {soldier.status}
          </div>
          <div className="flex items-center gap-1 group relative cursor-help">
            <Info size={12} className="text-slate-500" />
            <span className={`text-[8px] font-black uppercase tracking-widest ${soldier.baselineStatus === 'LEARNED' ? 'text-emerald-500' : 'text-yellow-500'}`}>
              Baseline: {soldier.baselineStatus}
            </span>
            <div className="absolute bottom-full right-0 mb-2 w-48 p-3 bg-slate-950 border border-slate-800 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 shadow-2xl">
               <p className="text-[9px] text-slate-400 mb-1 uppercase font-black">Baseline Intel</p>
               <p className="text-[9px] text-slate-500 leading-normal italic">Historical vitals profile successfully learned. Last updated: {soldier.lastBaselineUpdate}.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Selection */}
      <div className="flex border-b border-slate-800">
        <button 
          onClick={() => setActiveTab('vitals')}
          className={`flex-1 py-2 text-[10px] font-black uppercase tracking-widest transition-all border-b-2 ${activeTab === 'vitals' ? 'border-cyan-500 text-cyan-400 bg-cyan-500/5' : 'border-transparent text-slate-500 hover:text-slate-300'}`}
        >
          Vitals
        </button>
        <button 
          onClick={() => setActiveTab('prediction')}
          className={`flex-1 py-2 text-[10px] font-black uppercase tracking-widest transition-all border-b-2 ${activeTab === 'prediction' ? 'border-purple-500 text-purple-400 bg-purple-500/5' : 'border-transparent text-slate-500 hover:text-slate-300'}`}
        >
          Prediction
        </button>
      </div>

      {activeTab === 'vitals' ? (
        <div className="space-y-5 animate-in fade-in duration-500">
          <div className="grid grid-cols-2 gap-3">
            <MetricCard icon={<Heart size={14} className="text-red-500" />} label="PULSE" value={Math.round(soldier.vitals.heartRate)} unit="BPM" />
            <MetricCard icon={<Wind size={14} className="text-blue-400" />} label="OXYGEN" value={Math.round(soldier.vitals.spo2)} unit="%" />
            <MetricCard icon={<Thermometer size={14} className="text-orange-400" />} label="BODY TEMP" value={soldier.vitals.temperature.toFixed(1)} unit="°C" />
            <MetricCard icon={<AlertTriangle size={14} className={soldier.environment.toxicGas > 0.5 ? 'text-red-500' : 'text-slate-500'} />} label="TOXIC GAS" value={soldier.environment.toxicGas.toFixed(2)} unit="ppm" alert={soldier.environment.toxicGas > 0.5} />
          </div>

          {alertDetails && (
            <div className="border border-red-900/40 rounded-lg overflow-hidden bg-red-950/5">
              <button 
                onClick={() => setShowExplain(!showExplain)}
                className="w-full flex items-center justify-between p-3 text-[10px] font-black text-red-500 uppercase tracking-widest hover:bg-red-950/20 transition-all border-b border-red-900/10"
              >
                <div className="flex items-center gap-2">
                  <Info size={12} className="animate-pulse" /> Why this alert?
                </div>
                {showExplain ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
              </button>
              
              {showExplain && (
                <div className="p-4 space-y-4 bg-slate-950/40">
                  <div className="grid grid-cols-1 gap-2">
                    {alertDetails.triggers.map((t, i) => (
                      <div key={i} className="flex items-center justify-between bg-black/30 p-2 rounded border border-red-900/10">
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">{t.label}</span>
                        <span className="text-[10px] text-red-400 font-mono">{t.val} <span className="text-[8px] text-slate-600">(Limit: {t.limit})</span></span>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center gap-4 border-t border-red-900/20 pt-3">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-1 text-[8px] font-black text-slate-500 uppercase"><Clock size={10} /> Duration</div>
                      <p className="text-[9px] text-slate-300 font-mono">{alertDetails.duration}</p>
                    </div>
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-1 text-[8px] font-black text-slate-500 uppercase"><Cpu size={10} /> Source</div>
                      <p className="text-[9px] text-emerald-500 font-mono font-bold">{alertDetails.source}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="h-40 w-full mt-2 relative">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="time" hide />
                <YAxis hide domain={['auto', 'auto']} />
                <Line type="monotone" dataKey="hr" stroke="#ef4444" strokeWidth={2} dot={false} isAnimationActive={false} />
                <Line type="monotone" dataKey="o2" stroke="#3b82f6" strokeWidth={2} dot={false} isAnimationActive={false} />
              </LineChart>
            </ResponsiveContainer>
            <div className="absolute top-2 right-2 text-[8px] font-mono text-slate-600 flex flex-col items-end gap-1 pointer-events-none">
              <div className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-red-500"></div> HR</div>
              <div className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div> SpO2</div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6 animate-in slide-in-from-right duration-500">
          <div className="bg-purple-950/10 border border-purple-500/20 p-5 rounded-xl space-y-4">
             <div className="flex items-center gap-3">
               <BrainCircuit size={18} className="text-purple-400" />
               <h3 className="text-xs font-black text-purple-400 uppercase tracking-widest">Quantum-Inspired Risk State</h3>
             </div>
             
             <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col">
                  <span className="text-[9px] text-slate-500 font-black uppercase">Future Probability</span>
                  <span className="text-2xl font-mono font-black text-white">{(Math.random() * 25).toFixed(1)}%</span>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-[9px] text-slate-500 font-black uppercase text-right">Confidence Score</span>
                  <span className="text-2xl font-mono font-black text-emerald-400">92.4%</span>
                </div>
             </div>

             <div className="h-[120px] w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="70%" data={[
                    { subject: 'Phase Stability', A: 85 },
                    { subject: 'Cluster Sync', A: soldier.status === 'OPTIMAL' ? 10 : 60 },
                    { subject: 'Entanglement', A: 45 },
                    { subject: 'Spectral Drift', A: 25 },
                  ]}>
                    <PolarGrid stroke="#334155" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 8 }} />
                    <Radar name="State" dataKey="A" stroke="#a78bfa" fill="#a78bfa" fillOpacity={0.4} />
                  </RadarChart>
                </ResponsiveContainer>
             </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-[9px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <Layers size={12} /> Predictive Markers
            </h4>
            <div className="space-y-2">
              <MarkerRow label="Respiratory Superposition" status="STABLE" />
              <MarkerRow label="Thermal Interference" status="NOMINAL" />
              <MarkerRow label="Heart Correlation Drift" status={soldier.status === 'CRITICAL' ? 'ANOMALY' : 'STABLE'} />
            </div>
          </div>
        </div>
      )}

      {/* Footer Controls */}
      <div className="mt-4 pt-4 border-t border-slate-800 flex justify-between items-center">
        <div className="flex items-center gap-2">
           <span className="text-[8px] text-slate-500 uppercase font-black">Latency</span>
           <span className="text-[10px] font-mono text-emerald-500 font-bold">~24ms</span>
        </div>
        <button 
          onClick={() => setShowRawData(true)}
          className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-[9px] font-black uppercase tracking-widest transition-all flex items-center gap-2"
        >
          <Binary size={12} /> View Raw Data
        </button>
      </div>

      {/* Raw Data Modal */}
      {showRawData && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm">
           <div className="max-w-md w-full bg-slate-900 border border-slate-700 rounded-xl overflow-hidden shadow-2xl flex flex-col">
              <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/50">
                <div className="flex items-center gap-3">
                  <Binary className="text-cyan-400" size={16} />
                  <span className="text-xs font-black text-white uppercase tracking-widest">RAW_TELEMETRY_INSPECTION</span>
                </div>
                <button onClick={() => setShowRawData(false)} className="p-1 hover:bg-slate-800 rounded-full text-slate-500">
                  <X size={20} />
                </button>
              </div>
              <div className="p-6 font-mono text-[10px] text-emerald-500 bg-black/40 overflow-y-auto max-h-[400px] custom-scrollbar">
                <p className="text-slate-500 mb-4 tracking-widest">// ACCESS_ID: {soldier.id}</p>
                <div className="space-y-2">
                   {Array.from({length: 12}).map((_, i) => (
                     <div key={i} className="flex gap-4 opacity-80 border-b border-slate-800/20 pb-1">
                        <span className="text-slate-700">[{new Date(Date.now() - i * 3000).toLocaleTimeString()}]</span>
                        <span className="flex-1">0x{Math.floor(Math.random()*0xFFFFFF).toString(16).toUpperCase()}</span>
                        <span>HR={Math.round(soldier.vitals.heartRate + Math.random()*4)}</span>
                        <span>O2={Math.round(soldier.vitals.spo2)}%</span>
                     </div>
                   ))}
                </div>
              </div>
              <div className="p-4 bg-slate-950 flex justify-end">
                 <button onClick={() => setShowRawData(false)} className="px-6 py-2 bg-slate-800 text-white rounded font-black text-[10px] uppercase tracking-widest">Close</button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

const MarkerRow = ({ label, status }: { label: string, status: string }) => (
  <div className="flex items-center justify-between p-2 bg-black/20 rounded border border-slate-800/50">
    <span className="text-[10px] text-slate-400 font-mono">{label}</span>
    <span className={`text-[9px] font-black uppercase tracking-tighter ${status === 'STABLE' || status === 'NOMINAL' ? 'text-emerald-500' : 'text-red-500 animate-pulse'}`}>{status}</span>
  </div>
);

const MetricCard = ({ icon, label, value, unit, alert }: any) => (
  <div className={`p-3 rounded-lg border border-slate-800 transition-colors bg-black/20 ${alert ? 'border-red-500/30 shadow-[inset_0_0_10px_rgba(239,68,68,0.1)]' : ''}`}>
    <div className="flex items-center gap-2 mb-1.5">
      {icon}
      <span className="text-[9px] text-slate-500 uppercase font-black tracking-widest">{label}</span>
    </div>
    <div className="flex items-baseline gap-1">
      <span className="text-2xl font-mono font-black text-white">{value}</span>
      <span className="text-[9px] text-slate-600 font-bold">{unit}</span>
    </div>
  </div>
);

export default VitalsPanel;
