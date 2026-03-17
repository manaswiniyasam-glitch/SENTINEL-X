
import React, { useEffect, useState } from 'react';
import { Soldier, BioRiskForecast, HealthStatus } from '../types';
import { forecastBiologicalThreat } from '../services/geminiService';
import { Brain, ShieldAlert, Zap, TrendingUp, Microscope, Activity, Radar, AlertTriangle, Atom, Layers, Waves, Sparkles, Binary, Fingerprint, Pulse } from 'lucide-react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar as RechartsRadar, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, BarChart, Bar, Cell } from 'recharts';

interface BioIntelPanelProps {
  soldiers: Soldier[];
}

const BioIntelPanel: React.FC<BioIntelPanelProps> = ({ soldiers }) => {
  const [forecast, setForecast] = useState<BioRiskForecast | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const runForecast = async () => {
      setIsLoading(true);
      const result = await forecastBiologicalThreat(soldiers);
      setForecast(result);
      setIsLoading(false);
    };
    runForecast();
  }, [soldiers]);

  const radarData = [
    { subject: 'Cluster Sync', A: (forecast?.anomalyLevel || 0), fullMark: 100 },
    { subject: 'RR Drift', A: (forecast?.spreadProbability || 0), fullMark: 100 },
    { subject: 'Agent Match', A: (forecast?.confidence || 0), fullMark: 100 },
    { subject: 'Grid Risk', A: soldiers.filter(s => s.status !== HealthStatus.OPTIMAL).length * 20, fullMark: 100 },
    { subject: 'Entanglement', A: (forecast?.quantumState?.entanglementScore || 0) * 100, fullMark: 100 },
  ];

  const superpositionData = (forecast?.quantumState?.superpositionAgents || []).map(agent => ({
    name: agent.name,
    prob: agent.probability * 100
  }));

  const interferenceData = (forecast?.quantumState?.interferencePattern || []).map((val, i) => ({
    step: i,
    val: val * 100
  }));

  return (
    <div className="flex-1 flex flex-col h-full bg-[#010409] overflow-hidden">
      {/* Fixed Sub-Header with Quantum Stats */}
      <div className="shrink-0 h-14 bg-slate-900/40 border-b border-slate-800 flex items-center justify-between px-8 glass-panel z-20">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Atom className="text-cyan-400 animate-spin-slow" size={16} />
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Quantum_Core: ACTIVE</span>
          </div>
          <div className="h-4 w-px bg-slate-800"></div>
          <div className="flex items-center gap-2">
             <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Coherence:</span>
             <span className={`text-[10px] font-mono font-bold ${forecast?.quantumState?.stateDecoherence ? 'text-red-500' : 'text-emerald-500'}`}>
                {forecast?.quantumState?.stateDecoherence ? 'DECOHERENCE_ALERT' : 'STABLE_WAVE_FUNCTION'}
             </span>
          </div>
        </div>
        <div className="flex items-center gap-6">
           <div className="flex items-center gap-2">
             <Layers size={14} className="text-purple-400" />
             <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Entropy:</span>
             <span className="text-[10px] font-mono font-bold text-white">{((forecast?.quantumState?.uncertaintyCoefficient || 0) * 100).toFixed(2)}%</span>
           </div>
           <div className="px-3 py-1 bg-purple-950/30 border border-purple-500/30 rounded text-[9px] font-black text-purple-400">
             VIRTUAL_QUBIT_ARRAY_ONLINE
           </div>
        </div>
      </div>

      {/* Main Scrollable Report Area */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-8 space-y-8">
        <header className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <h2 className="text-4xl font-black text-white flex items-center gap-4 uppercase tracking-tighter">
              <div className="p-3 bg-purple-600/10 border border-purple-500/30 rounded-2xl">
                <Brain className="text-purple-400" size={36} />
              </div>
              Bio-Intelligence <span className="text-purple-500">Forecasting</span>
            </h2>
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-1">Regional Anomaly Index</span>
              <div className="flex items-baseline gap-2">
                 <span className={`text-6xl font-mono font-black tracking-tighter ${forecast && forecast.anomalyLevel > 50 ? 'text-red-500' : 'text-purple-400'}`}>
                   {isLoading ? '--' : forecast?.anomalyLevel}
                 </span>
                 <span className="text-xl font-black text-slate-700">%</span>
              </div>
            </div>
          </div>
          <p className="text-xs text-slate-500 font-mono tracking-widest uppercase border-t border-slate-800/50 pt-4 max-w-2xl">
            Early Warning Bio-threat detection system using non-local health correlation and quantum-inspired probabilistic modeling.
          </p>
        </header>

        {/* Intelligence Grid */}
        <div className="grid grid-cols-12 gap-8 items-start">
          {/* Neural & Probabilistic Matrix */}
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-8">
            <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-8 relative overflow-hidden group">
              <div className="module-label">NEURAL_THREAT_SIGNATURE</div>
              <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
                <Radar size={120} />
              </div>
              <h3 className="text-sm font-black text-purple-400 uppercase tracking-widest mb-8 flex items-center gap-3">
                <Radar size={18} /> Asset-Level Risk Correlation
              </h3>
              
              <div className="h-[320px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                    <PolarGrid stroke="#1e293b" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 10, fontWeight: 'bold' }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                    <RechartsRadar
                      name="Risk State"
                      dataKey="A"
                      stroke="#a78bfa"
                      fill="#a78bfa"
                      fillOpacity={0.4}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-8 space-y-4">
                 <div className="flex justify-between items-end">
                   <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Projected Tactical Impact</span>
                   <span className={`text-lg font-black ${forecast?.projectedImpact === 'HIGH' ? 'text-red-500' : 'text-purple-400'}`}>{forecast?.projectedImpact}</span>
                 </div>
                 <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden border border-slate-800">
                   <div 
                    className={`h-full transition-all duration-1000 ${forecast && forecast.anomalyLevel > 50 ? 'bg-red-500' : 'bg-purple-500'}`} 
                    style={{ width: `${forecast?.anomalyLevel || 0}%` }}
                   ></div>
                 </div>
              </div>
            </div>

            <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-8">
              <div className="module-label">UNCERTAINTY_PHASE_MAP</div>
              <h3 className="text-sm font-black text-cyan-400 uppercase tracking-widest mb-6 flex items-center gap-3">
                <Layers size={18} /> Probabilistic Wave Function
              </h3>
              <div className="grid grid-cols-2 gap-8 mb-8">
                <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800">
                  <span className="text-[9px] text-slate-500 uppercase font-black block mb-2">Entanglement Score</span>
                  <span className="text-2xl font-mono font-black text-white">{((forecast?.quantumState?.entanglementScore || 0) * 100).toFixed(1)}</span>
                </div>
                <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800">
                  <span className="text-[9px] text-slate-500 uppercase font-black block mb-2">Coherence Ratio</span>
                  <span className="text-2xl font-mono font-black text-white">{((1 - (forecast?.quantumState?.uncertaintyCoefficient || 0)) * 100).toFixed(1)}</span>
                </div>
              </div>
              <div className="h-20 w-full flex items-end gap-1.5 px-2">
                {interferenceData.map((d, i) => (
                  <div key={i} className="flex-1 bg-slate-950 rounded-t-lg relative group">
                    <div 
                      className="absolute bottom-0 left-0 right-0 bg-cyan-500/30 group-hover:bg-cyan-500/50 transition-all duration-500" 
                      style={{ height: `${d.val}%` }}
                    />
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 flex items-center justify-center pointer-events-none">
                      <span className="text-[8px] font-mono text-cyan-400">{d.val.toFixed(0)}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex justify-between text-[8px] font-black text-slate-600 uppercase tracking-widest px-1">
                <span>Phase_Start</span>
                <span>Interference_Pattern_v2</span>
                <span>Phase_End</span>
              </div>
            </div>
          </div>

          {/* Intelligence Feed & Detailed Agent Analysis */}
          <div className="col-span-12 lg:col-span-7 flex flex-col gap-8">
            {/* Probabilistic Superposition Matrix */}
            <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-8 relative">
              <div className="module-label">SUPERPOSITION_MATRIX</div>
              <h3 className="text-sm font-black text-cyan-400 uppercase tracking-widest mb-8 flex items-center gap-3">
                <Sparkles size={18} /> Concurrent Agent Probability State
              </h3>
              
              <div className="h-48 w-full mb-8">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={superpositionData}>
                    <XAxis dataKey="name" axisLine={false} tick={false} />
                    <YAxis hide domain={[0, 100]} />
                    <Tooltip 
                      cursor={{fill: '#1e293b', opacity: 0.4}}
                      contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px', fontSize: '11px', color: '#fff' }} 
                    />
                    <Bar dataKey="prob" radius={[6, 6, 0, 0]}>
                      {superpositionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.prob > 60 ? '#ef4444' : '#06b6d4'} fillOpacity={0.8} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {superpositionData.map((s, i) => (
                  <div key={i} className="flex flex-col bg-slate-950/80 p-4 rounded-xl border border-slate-800/60 hover:border-cyan-500/30 transition-all">
                    <span className="text-[10px] text-slate-500 uppercase font-black mb-2 truncate" title={s.name}>{s.name}</span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-xl font-mono font-black text-white">{s.prob.toFixed(1)}</span>
                      <span className="text-[10px] text-slate-600 font-bold">%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Analysis Feed */}
            <div className="bg-slate-900/40 border border-slate-800 rounded-2xl flex flex-col min-h-[500px]">
              <div className="module-label">LIVE_FORECAST_FEED</div>
              <div className="h-14 bg-slate-900/90 border-b border-slate-800 px-8 flex items-center justify-between shrink-0 glass-panel">
                <div className="flex items-center gap-3">
                  <Fingerprint size={16} className="text-purple-400" />
                  <span className="text-[11px] font-black text-slate-300 uppercase tracking-widest">Early Identification Markers</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                  <span className="text-[9px] text-emerald-400 font-bold uppercase tracking-widest">Synchronized</span>
                </div>
              </div>
              
              {/* Internal Scrolling Section for "Descriptive Live" */}
              <div className="flex-1 overflow-y-auto custom-scrollbar p-8 space-y-6 max-h-[600px]">
                {isLoading ? (
                  <div className="flex flex-col items-center justify-center py-20 gap-4 opacity-40">
                    <Activity size={48} className="animate-bounce text-purple-500" />
                    <p className="text-xs font-mono animate-pulse uppercase tracking-[0.4em]">Aggregating Non-Local Telemetry...</p>
                  </div>
                ) : (
                  <>
                    <div className="bg-purple-900/10 border border-purple-500/20 p-6 rounded-2xl">
                      <div className="flex items-center gap-3 mb-4">
                        <Binary size={16} className="text-purple-400" />
                        <h4 className="text-xs font-black text-purple-400 uppercase tracking-widest">Primary Agent Classification</h4>
                      </div>
                      <p className="text-lg font-mono text-white leading-relaxed font-bold italic">
                        "{forecast?.potentialAgent}"
                      </p>
                    </div>

                    <div className="space-y-4">
                      {forecast?.earlyWarningSigns.map((sign, i) => (
                        <div key={i} className="flex items-start gap-6 p-6 bg-slate-950/40 border border-slate-800 rounded-2xl hover:border-purple-500/30 transition-all hover:bg-slate-950/60">
                          <div className="p-3 bg-slate-900 rounded-xl shrink-0 border border-slate-800 shadow-inner">
                            <TrendingUp size={20} className="text-purple-400" />
                          </div>
                          <div>
                            <div className="flex items-center gap-3 mb-1">
                              <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Quantum Pattern Match #{i + 1}</h5>
                              <span className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded text-[8px] font-black text-emerald-500 uppercase">Validated</span>
                            </div>
                            <p className="text-sm text-slate-300 leading-relaxed font-mono">{sign}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {forecast && forecast.anomalyLevel > 60 && (
                      <div className="bg-red-500/10 border-2 border-red-500/30 p-8 rounded-2xl flex items-center gap-8 animate-subtle-pulse">
                        <AlertTriangle className="text-red-500 shrink-0" size={48} />
                        <div className="space-y-2">
                          <p className="text-sm font-black text-red-500 uppercase tracking-[0.2em]">Critical Cluster Variance Detected</p>
                          <p className="text-xs text-slate-400 font-mono leading-relaxed">
                            Synchronized baseline drift across {forecast.affectedSectors.join(', ')} exceeds safe threshold. Wave function collapsing into active threat state.
                          </p>
                          <div className="pt-2">
                             <button className="px-6 py-2 bg-red-600 hover:bg-red-500 text-white font-black uppercase text-[10px] tracking-widest rounded transition-all">
                               INITIATE_QUARANTINE_PROTOCOL
                             </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* Interference Visualization */}
            <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-8 overflow-hidden flex flex-col gap-6">
               <div className="flex justify-between items-center">
                 <div className="flex flex-col gap-1">
                    <h3 className="text-sm font-black text-slate-200 uppercase tracking-widest flex items-center gap-3">
                      <Waves size={18} className="text-cyan-500" /> Multi-Asset Interference Matrix
                    </h3>
                    <p className="text-[10px] text-slate-500 font-mono">Simulating wave-based health drift patterns over 12-cycle window</p>
                 </div>
                 <div className="flex gap-6 text-[9px] font-black uppercase tracking-widest">
                   <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_5px_rgba(168,139,250,0.5)]"></div> RESPIRATORY_WAVE</div>
                   <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_5px_rgba(59,130,246,0.5)]"></div> THERMAL_PHASE</div>
                 </div>
               </div>
               <div className="h-[240px] w-full">
                 <ResponsiveContainer width="100%" height="100%">
                   <AreaChart data={Array.from({length: 24}).map((_, i) => ({
                     time: i,
                     rr: 16 + (Math.sin(i * 0.4) * 3) + (i * 0.1),
                     temp: 36.6 + (Math.cos(i * 0.25) * 0.4) + (i * 0.03)
                   }))}>
                     <defs>
                       <linearGradient id="colorRrBI" x1="0" y1="0" x2="0" y2="1">
                         <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.4}/>
                         <stop offset="95%" stopColor="#a78bfa" stopOpacity={0}/>
                       </linearGradient>
                       <linearGradient id="colorTempBI" x1="0" y1="0" x2="0" y2="1">
                         <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                         <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                       </linearGradient>
                     </defs>
                     <XAxis dataKey="time" hide />
                     <YAxis hide domain={['auto', 'auto']} />
                     <Tooltip 
                        contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px', fontSize: '10px' }} 
                        itemStyle={{ fontWeight: 'bold' }}
                     />
                     <Area type="monotone" dataKey="rr" stroke="#a78bfa" fillOpacity={1} fill="url(#colorRrBI)" strokeWidth={3} />
                     <Area type="monotone" dataKey="temp" stroke="#3b82f6" fillOpacity={1} fill="url(#colorTempBI)" strokeWidth={2} strokeDasharray="5 5" />
                   </AreaChart>
                 </ResponsiveContainer>
               </div>
            </div>
          </div>
        </div>
        
        {/* Page Footer Buffer */}
        <div className="h-20 flex items-center justify-center opacity-20 border-t border-slate-800">
           <span className="text-[10px] font-mono tracking-[0.5em] text-slate-500">END_OF_INTELLIGENCE_REPORT_v2.5.0</span>
        </div>
      </div>
    </div>
  );
};

export default BioIntelPanel;
