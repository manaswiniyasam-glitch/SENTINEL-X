
import React from 'react';
import { Soldier, HealthStatus } from '../types';
import { User, ShieldAlert, Target } from 'lucide-react';

interface TacticalMapProps {
  soldiers: Soldier[];
  onSelectSoldier: (id: string) => void;
  selectedId?: string;
}

const TacticalMap: React.FC<TacticalMapProps> = ({ soldiers, onSelectSoldier, selectedId }) => {
  return (
    <div className="relative w-full h-full bg-slate-900/20 overflow-hidden">
      {/* Grid Lines */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
        style={{
          backgroundImage: 'radial-gradient(circle, #475569 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}>
      </div>
      
      {/* Map Content */}
      <div className="relative w-full h-full p-8">
        {soldiers.map((soldier) => {
          const isSelected = selectedId === soldier.id;
          const statusColor = soldier.status === HealthStatus.CRITICAL 
            ? 'text-red-500' 
            : soldier.status === HealthStatus.WARNING 
              ? 'text-yellow-500' 
              : 'text-green-500';

          return (
            <div
              key={soldier.id}
              className={`absolute transition-all duration-700 cursor-pointer group flex flex-col items-center z-20`}
              style={{ left: `${soldier.position.x}%`, top: `${soldier.position.y}%`, transform: 'translate(-50%, -50%)' }}
              onClick={() => onSelectSoldier(soldier.id)}
            >
              <div className={`relative flex items-center justify-center p-3 rounded-full border-2 bg-slate-900 transition-all duration-300 ${isSelected ? 'scale-150 border-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.6)] z-30' : 'border-slate-700 hover:border-slate-500'}`}>
                <User size={isSelected ? 24 : 20} className={statusColor} />
                {soldier.status !== HealthStatus.OPTIMAL && (
                  <div className="absolute -top-1 -right-1 bg-red-600 rounded-full animate-pulse border border-white p-0.5">
                    <ShieldAlert size={10} className="text-white" />
                  </div>
                )}
              </div>
              <div className={`mt-2 flex flex-col items-center transition-opacity duration-300 ${isSelected ? 'opacity-100' : 'opacity-60 group-hover:opacity-100'}`}>
                <span className={`text-[10px] font-mono font-bold whitespace-nowrap px-2 py-0.5 rounded bg-slate-950/90 border ${isSelected ? 'text-cyan-400 border-cyan-700 shadow-[0_0_10px_rgba(6,182,212,0.2)]' : 'text-slate-400 border-slate-800'}`}>
                  {soldier.rank} {soldier.name}
                </span>
                <span className="text-[8px] font-mono text-slate-600 mt-0.5 tracking-tighter">{soldier.id}</span>
              </div>
            </div>
          );
        })}
        
        {/* Dynamic Threat Zones (Mock visualization based on high toxicGas or low oxygen) */}
        {soldiers.filter(s => s.environment.toxicGas > 0.5 || s.environment.oxygen < 19.5).map((s, idx) => (
          <div 
            key={`threat-${idx}`}
            className="absolute rounded-full bg-red-500/5 border border-red-500/20 animate-pulse pointer-events-none z-10"
            style={{
              left: `${s.position.x}%`,
              top: `${s.position.y}%`,
              width: '180px',
              height: '180px',
              transform: 'translate(-50%, -50%)'
            }}
          >
            <div className="absolute top-2 left-1/2 -translate-x-1/2 text-[8px] font-black text-red-600 uppercase tracking-[0.3em] whitespace-nowrap bg-red-950/20 px-2 py-0.5 rounded blur-[0.2px]">
              HAZARD_DETECTED
            </div>
          </div>
        ))}
      </div>
      
      {/* HUD Elements */}
      <div className="absolute bottom-6 left-6 flex flex-col gap-2 pointer-events-none z-30">
        <div className="bg-slate-950/80 backdrop-blur-sm p-3 rounded-lg border border-slate-800 flex flex-col gap-2">
           <div className="text-[8px] font-bold text-slate-500 uppercase tracking-widest mb-1 border-b border-slate-800 pb-1">Map Legend</div>
           <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-[9px] text-slate-400">
              <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_5px_rgba(34,197,94,0.5)]"></div> Optimal
            </div>
            <div className="flex items-center gap-2 text-[9px] text-slate-400">
              <div className="w-2 h-2 rounded-full bg-yellow-500 shadow-[0_0_5px_rgba(234,179,8,0.5)]"></div> Warning
            </div>
            <div className="flex items-center gap-2 text-[9px] text-slate-400">
              <div className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_5px_rgba(239,68,68,0.5)]"></div> Critical
            </div>
          </div>
        </div>
      </div>

      {/* Compass / Orientation */}
      <div className="absolute top-12 right-6 p-2 border border-slate-800 rounded-full bg-slate-950/40 pointer-events-none">
        <Target size={20} className="text-slate-700 opacity-50" />
      </div>
    </div>
  );
};

export default TacticalMap;
