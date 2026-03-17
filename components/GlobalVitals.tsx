
import React, { useState } from 'react';
import { Soldier, HealthStatus } from '../types';
import { Heart, Wind, Thermometer, ShieldAlert, Target, Info, UserPlus } from 'lucide-react';
import AddSoldierModal from './AddSoldierModal';

interface GlobalVitalsProps {
  soldiers: Soldier[];
  onSelect: (id: string) => void;
  onAddSoldier: (soldier: Soldier) => void;
  advanced?: boolean;
}

const GlobalVitals: React.FC<GlobalVitalsProps> = ({ soldiers, onSelect, onAddSoldier, advanced }) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  return (
    <div className="flex-1 p-6 overflow-y-auto custom-scrollbar">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white uppercase tracking-tighter">Force Readiness Monitor</h2>
          <p className="text-xs text-slate-500 font-mono">Real-time vitals for all units in Alpha Sector</p>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex gap-4">
            <SummaryCard label="ACTIVE" count={soldiers.length} color="text-cyan-400" />
            <SummaryCard label="WARNING" count={soldiers.filter(s => s.status === HealthStatus.WARNING).length} color="text-yellow-500" />
            <SummaryCard label="CRITICAL" count={soldiers.filter(s => s.status === HealthStatus.CRITICAL).length} color="text-red-500" />
          </div>
          <div className="h-8 w-px bg-slate-800"></div>
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 px-6 py-2 bg-slate-900 hover:bg-slate-800 border border-cyan-500/30 hover:border-cyan-500/60 text-cyan-400 rounded-lg transition-all group"
          >
            <UserPlus size={18} className="group-hover:scale-110 transition-transform" />
            <span className="text-[10px] font-black uppercase tracking-widest">Add Soldier</span>
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {soldiers.map(soldier => (
          <div 
            key={soldier.id} 
            onClick={() => onSelect(soldier.id)}
            className={`cursor-pointer bg-slate-900 border transition-all p-5 rounded-xl hover:scale-[1.02] active:scale-[0.98] ${
              soldier.status === HealthStatus.CRITICAL ? 'border-red-500/50 glow-red' : 
              soldier.status === HealthStatus.WARNING ? 'border-yellow-500/50 glow-yellow' : 
              'border-slate-800 hover:border-slate-600'
            }`}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex flex-col gap-1">
                <h3 className="font-bold text-white text-lg tracking-tight">{soldier.rank} {soldier.name}</h3>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-cyan-400 font-black bg-cyan-950/20 px-1.5 py-0.5 rounded border border-cyan-900/40">
                    {soldier.id}
                  </span>
                  <span className="text-[9px] font-mono text-slate-600 tracking-widest uppercase">{soldier.unit}</span>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <StatusBadge status={soldier.status} />
                <div className="flex items-center gap-1">
                  <div className={`w-1.5 h-1.5 rounded-full ${soldier.baselineStatus === 'LEARNED' ? 'bg-emerald-500' : 'bg-yellow-500'}`}></div>
                  <span className="text-[8px] font-black text-slate-600 uppercase">Baseline</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <MetricItem icon={<Heart size={12} className="text-red-500" />} label="HR" value={Math.round(soldier.vitals.heartRate)} unit="BPM" />
              <MetricItem icon={<Wind size={12} className="text-blue-400" />} label="O2" value={Math.round(soldier.vitals.spo2)} unit="%" />
              <MetricItem icon={<Thermometer size={12} className="text-orange-400" />} label="TEMP" value={soldier.vitals.temperature.toFixed(1)} unit="°C" />
            </div>

            {advanced && (
               <div className="mt-4 p-2 bg-black/30 border border-slate-800 rounded flex justify-between items-center">
                 <span className="text-[8px] text-slate-500 font-black uppercase">Confidence %</span>
                 <span className="text-[10px] font-mono font-bold text-emerald-400">98.2%</span>
               </div>
            )}

            <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-[10px]">
              <span className="text-slate-500 uppercase flex items-center gap-1">
                <Target size={10} /> POS: {soldier.position.x}, {soldier.position.y}
              </span>
              <span className="text-slate-600 font-mono text-[9px]">SYNC: 1s AGO</span>
            </div>
          </div>
        ))}
      </div>

      {isAddModalOpen && (
        <AddSoldierModal 
          onClose={() => setIsAddModalOpen(false)} 
          onAdd={onAddSoldier} 
        />
      )}
    </div>
  );
};

const SummaryCard = ({ label, count, color }: any) => (
  <div className="bg-slate-900/50 border border-slate-800 px-4 py-2 rounded-lg text-center min-w-[80px]">
    <div className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">{label}</div>
    <div className={`text-xl font-mono font-bold ${color}`}>{count}</div>
  </div>
);

const StatusBadge = ({ status }: { status: HealthStatus }) => {
  const colors = {
    [HealthStatus.OPTIMAL]: 'bg-green-500/10 text-green-500 border-green-500/20',
    [HealthStatus.WARNING]: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
    [HealthStatus.CRITICAL]: 'bg-red-500/10 text-red-500 border-red-500/20',
    [HealthStatus.UNKNOWN]: 'bg-slate-500/10 text-slate-500 border-slate-500/20',
  };
  return (
    <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded border uppercase ${colors[status]}`}>
      {status}
    </span>
  );
};

const MetricItem = ({ icon, label, value, unit }: any) => (
  <div className="bg-slate-950 p-2 rounded border border-slate-800/50">
    <div className="flex items-center gap-1 text-[8px] text-slate-500 uppercase font-bold mb-1">
      {icon} {label}
    </div>
    <div className="text-sm font-mono text-slate-200">
      {value}<span className="text-[8px] ml-0.5 text-slate-600">{unit}</span>
    </div>
  </div>
);

export default GlobalVitals;
