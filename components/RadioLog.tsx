
import React, { useState, useMemo } from 'react';
import { Terminal, Radio, ChevronRight, Database, Search, Filter, Clock, Users, Calendar, BarChart3, Activity, Heart, Wind, Zap, Thermometer } from 'lucide-react';
import { RadioPacket } from '../types';

interface RadioLogProps {
  packets: RadioPacket[];
  fullHeight?: boolean;
  advanced?: boolean;
}

const RadioLog: React.FC<RadioLogProps> = ({ packets, fullHeight, advanced }) => {
  const [idFilter, setIdFilter] = useState('');
  const [unitFilter, setUnitFilter] = useState('ALL_SQUADS');
  const [timeRange, setTimeRange] = useState('FULL_HISTORY');

  // Extract unique units for the squad filter
  const uniqueUnits = useMemo(() => {
    const units = new Set<string>();
    packets.forEach(p => { if (p.unit) units.add(p.unit); });
    return Array.from(units).sort();
  }, [packets]);

  const filteredPackets = useMemo(() => {
    let result = packets;

    // Filter by Soldier ID
    if (idFilter) {
      result = result.filter(p => p.sourceId.toLowerCase().includes(idFilter.toLowerCase()));
    }

    // Filter by Squad (Unit)
    if (unitFilter !== 'ALL_SQUADS') {
      result = result.filter(p => p.unit === unitFilter);
    }

    // Filter by Time Range (Relative History)
    if (timeRange !== 'FULL_HISTORY') {
      const now = Date.now();
      let threshold = 0;
      switch (timeRange) {
        case 'LAST_1M': threshold = now - 60000; break;
        case 'LAST_5M': threshold = now - 300000; break;
        case 'LAST_15M': threshold = now - 900000; break;
        default: threshold = 0;
      }
      result = result.filter(p => p.realTimestamp >= threshold);
    }

    return result;
  }, [packets, idFilter, unitFilter, timeRange]);

  // Real-time Analytics for the filtered selection
  const analytics = useMemo(() => {
    if (filteredPackets.length === 0) return null;
    
    const count = filteredPackets.length;
    let sumHR = 0;
    let sumO2 = 0;
    let sumTemp = 0;
    let maxGas = 0;

    filteredPackets.forEach(p => {
      sumHR += parseFloat(p.decoded.hr);
      sumO2 += parseFloat(p.decoded.o2);
      sumTemp += parseFloat(p.decoded.temp);
      maxGas = Math.max(maxGas, parseFloat(p.decoded.gas));
    });

    return {
      avgHR: Math.round(sumHR / count),
      avgO2: Math.round(sumO2 / count),
      avgTemp: (sumTemp / count).toFixed(1),
      peakGas: maxGas.toFixed(2),
      packetCount: count,
      idMatch: idFilter && filteredPackets.every(p => p.sourceId.toLowerCase() === idFilter.toLowerCase())
    };
  }, [filteredPackets, idFilter]);

  return (
    <div className="font-mono overflow-hidden flex flex-col h-full bg-slate-950/20 relative">
      {/* Advanced Filter Console */}
      <div className="shrink-0 bg-slate-900/80 border-b border-slate-800/50 p-4 space-y-4 shadow-xl z-20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Database size={10} className="text-slate-600" />
            <span className="text-[8px] font-black text-slate-600 uppercase tracking-widest">
              LOGS_HISTORY_REPORTS // DECODED_RF_STREAM
            </span>
          </div>
          <div className="flex items-center gap-2 text-cyan-500/50">
            <Terminal size={10} />
            <span className="text-[8px] font-black uppercase">Channel: 433.92MHz</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Soldier ID Search */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[8px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
              <Search size={10} /> Soldier ID Filter
            </label>
            <div className="flex items-center bg-black/40 rounded px-3 border border-slate-800 focus-within:border-cyan-500/50 transition-all">
              <input 
                type="text" 
                placeholder="Ex: S-9F2A-X1" 
                value={idFilter}
                onChange={(e) => setIdFilter(e.target.value)}
                className="bg-transparent border-none text-[10px] text-slate-300 font-mono py-2 w-full focus:outline-none focus:ring-0 placeholder:text-slate-700"
              />
            </div>
          </div>

          {/* Squad Filter */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[8px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
              <Users size={10} /> Squad Selection
            </label>
            <div className="relative">
              <select 
                value={unitFilter}
                onChange={(e) => setUnitFilter(e.target.value)}
                className="w-full bg-black/40 border border-slate-800 rounded px-3 py-2 text-[10px] text-slate-300 font-mono appearance-none focus:outline-none focus:border-cyan-500/50 cursor-pointer"
              >
                <option value="ALL_SQUADS">ALL_SQUADS</option>
                {uniqueUnits.map(unit => (
                  <option key={unit} value={unit}>{unit}</option>
                ))}
              </select>
              <ChevronRight size={12} className="absolute right-3 top-1/2 -translate-y-1/2 rotate-90 text-slate-700 pointer-events-none" />
            </div>
          </div>

          {/* Date/Time History Filter */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[8px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
              <Clock size={10} /> History Range
            </label>
            <div className="relative">
              <select 
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="w-full bg-black/40 border border-slate-800 rounded px-3 py-2 text-[10px] text-slate-300 font-mono appearance-none focus:outline-none focus:border-cyan-500/50 cursor-pointer"
              >
                <option value="FULL_HISTORY">FULL_HISTORY (SESSION)</option>
                <option value="LAST_1M">LAST 60 SECONDS</option>
                <option value="LAST_5M">LAST 5 MINUTES</option>
                <option value="LAST_15M">LAST 15 MINUTES</option>
              </select>
              <Calendar size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-700 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Intelligence Snapshot (Visible when data is filtered) */}
      {analytics && (idFilter || unitFilter !== 'ALL_SQUADS') && (
        <div className="shrink-0 p-4 bg-slate-900/60 border-b border-cyan-900/20 animate-in fade-in slide-in-from-top-2 duration-500">
          <div className="flex items-center gap-3 mb-4">
             <div className="p-1.5 bg-cyan-500/10 border border-cyan-500/30 rounded">
               <BarChart3 size={14} className="text-cyan-400" />
             </div>
             <h3 className="text-[10px] font-black text-white uppercase tracking-[0.2em]">
               {analytics.idMatch ? `Asset_Intelligence: ${idFilter}` : `Selection_Aggregate: ${unitFilter}`}
             </h3>
             <div className="h-px flex-1 bg-gradient-to-r from-cyan-500/20 to-transparent"></div>
             <div className="text-[8px] font-black text-slate-500">PKTS_FOUND: {analytics.packetCount}</div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
             <AnalyticsCard icon={<Heart size={12} className="text-red-500" />} label="AVG_HR" value={analytics.avgHR} unit="BPM" />
             <AnalyticsCard icon={<Wind size={12} className="text-blue-400" />} label="AVG_SpO2" value={analytics.avgO2} unit="%" />
             <AnalyticsCard icon={<Thermometer size={12} className="text-orange-400" />} label="AVG_TEMP" value={analytics.avgTemp} unit="°C" />
             <AnalyticsCard icon={<Zap size={12} className={parseFloat(analytics.peakGas) > 0.5 ? 'text-red-500 animate-pulse' : 'text-slate-500'} />} label="PEAK_GAS" value={analytics.peakGas} unit="ppm" />
          </div>
        </div>
      )}

      {/* Packet Stream */}
      <div className="flex-1 overflow-y-auto space-y-1 p-3 custom-scrollbar bg-black/20">
        {filteredPackets.map((packet, idx) => (
          <div key={idx} className="group flex items-start gap-3 py-1 px-2 hover:bg-emerald-500/5 transition-colors border-l border-transparent hover:border-emerald-500/30">
            <div className="flex items-center gap-1 shrink-0">
              <ChevronRight size={10} className="text-emerald-800 group-hover:text-emerald-500" />
              <span className="text-[9px] text-emerald-800 font-bold">[{packet.timestamp}]</span>
            </div>
            <div className="flex flex-col flex-1">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-[10px] text-emerald-500/80 font-bold shrink-0">{packet.sourceId}</span>
                  <span className="text-[8px] text-slate-600 font-mono tracking-tighter bg-slate-900 px-1 rounded">{packet.unit}</span>
                </div>
                {advanced && (
                  <div className="flex items-center gap-3">
                    <span className="text-[8px] text-cyan-600 font-black">CONF: 94%</span>
                    <span className="text-[8px] text-slate-700 truncate opacity-40 uppercase">RAW: {packet.raw}</span>
                  </div>
                )}
                {!advanced && <span className="text-[8px] text-slate-700 truncate opacity-40 uppercase">RAW: {packet.raw}</span>}
              </div>
              <div className="flex items-center gap-4 mt-0.5">
                <div className="flex items-center gap-1.5"><span className="text-[8px] text-slate-600 font-bold">HR</span><span className="text-[10px] text-slate-300">{packet.decoded.hr}</span></div>
                <div className="flex items-center gap-1.5"><span className="text-[8px] text-slate-600 font-bold">O2</span><span className="text-[10px] text-slate-300">{packet.decoded.o2}%</span></div>
                <div className="flex items-center gap-1.5"><span className="text-[8px] text-slate-600 font-bold">TEMP</span><span className="text-[10px] text-slate-300">{packet.decoded.temp}°C</span></div>
                {advanced && (
                   <div className="flex items-center gap-1.5"><span className="text-[8px] text-purple-600 font-bold">PRED_SCORE</span><span className="text-[10px] text-purple-300">0.02</span></div>
                )}
                <div className="flex items-center gap-1.5 ml-auto">
                  <span className="text-[8px] text-slate-600 font-bold">GAS</span>
                  <span className={`text-[10px] ${parseFloat(packet.decoded.gas) > 0.5 ? 'text-red-500 font-bold animate-pulse' : 'text-slate-400'}`}>
                    {packet.decoded.gas}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
        {filteredPackets.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center opacity-20 italic text-[10px] text-emerald-500 py-20">
            <Terminal size={32} className="mb-2" />
            {idFilter || unitFilter !== 'ALL_SQUADS' || timeRange !== 'FULL_HISTORY' 
              ? 'NO MATCHING HISTORICAL DATA FOUND FOR SPECIFIED FILTERS' 
              : 'SYNCHRONIZING RF CHANNEL 433.92MHZ...'}
          </div>
        )}
      </div>
    </div>
  );
};

const AnalyticsCard = ({ icon, label, value, unit }: any) => (
  <div className="bg-black/40 border border-slate-800 p-2 rounded-lg flex flex-col gap-1 transition-all hover:border-cyan-500/20">
    <div className="flex items-center gap-2">
      {icon}
      <span className="text-[8px] text-slate-500 uppercase font-black tracking-widest">{label}</span>
    </div>
    <div className="flex items-baseline gap-1">
      <span className="text-sm font-mono font-black text-white">{value}</span>
      <span className="text-[7px] text-slate-600 font-bold uppercase">{unit}</span>
    </div>
  </div>
);

export default RadioLog;
