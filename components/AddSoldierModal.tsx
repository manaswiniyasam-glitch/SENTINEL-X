
import React, { useState, useEffect } from 'react';
import { X, UserPlus, Shield, Fingerprint, Database, Check } from 'lucide-react';
import { Soldier, HealthStatus } from '../types';

interface AddSoldierModalProps {
  onClose: () => void;
  onAdd: (soldier: Soldier) => void;
}

const AddSoldierModal: React.FC<AddSoldierModalProps> = ({ onClose, onAdd }) => {
  const [name, setName] = useState('');
  const [unit, setUnit] = useState('Alpha-9');
  const [rank, setRank] = useState('PVT');
  const [status, setStatus] = useState<HealthStatus>(HealthStatus.OPTIMAL);
  const [generatedId, setGeneratedId] = useState('');

  useEffect(() => {
    // Generate S-XXXX-XX format ID
    const randomHex = (len: number) => 
      Math.random().toString(16).substring(2, 2 + len).toUpperCase();
    const id = `S-${randomHex(4)}-${randomHex(2)}`;
    setGeneratedId(id);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newSoldier: Soldier = {
      id: generatedId,
      name: name.trim(),
      rank,
      unit,
      position: { 
        x: 20 + Math.random() * 60, 
        y: 20 + Math.random() * 60 
      },
      vitals: { heartRate: 70, temperature: 36.6, spo2: 98, respiration: 14 },
      environment: { oxygen: 20.9, toxicGas: 0.0, ambientTemp: 22.0 },
      status: HealthStatus.OPTIMAL,
      lastUpdated: Date.now(),
      baselineStatus: 'LEARNING',
      lastBaselineUpdate: 'JUST_NOW'
    };

    onAdd(newSoldier);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm">
      <div className="max-w-lg w-full bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col animate-in fade-in zoom-in duration-300">
        <header className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-950/50">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-cyan-600/10 border border-cyan-500/40 rounded-lg">
              <UserPlus className="text-cyan-400" size={24} />
            </div>
            <div>
              <h2 className="text-xl font-black text-white uppercase tracking-tighter">Asset Registration</h2>
              <p className="text-[10px] text-slate-500 font-mono tracking-widest uppercase">Force_Grid_Entry_Protocol</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-full text-slate-500 transition-colors">
            <X size={20} />
          </button>
        </header>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <Fingerprint size={12} /> Auto-Generated Soldier ID
            </label>
            <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 flex items-center justify-between">
              <code className="text-cyan-400 font-bold tracking-[0.2em]">{generatedId}</code>
              <span className="text-[8px] font-black text-slate-700 uppercase px-2 py-0.5 border border-slate-800 rounded bg-slate-900">Read_Only</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Rank</label>
              <select 
                value={rank}
                onChange={(e) => setRank(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-cyan-500/50"
              >
                <option value="PVT">PVT</option>
                <option value="CPL">CPL</option>
                <option value="SGT">SGT</option>
                <option value="LT">LT</option>
                <option value="CPT">CPT</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Full Name</label>
              <input 
                autoFocus
                type="text"
                placeholder="Ex: J. Miller"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white placeholder:text-slate-700 focus:outline-none focus:border-cyan-500/50"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Unit / Squad</label>
              <select 
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-cyan-500/50"
              >
                <option value="Alpha-9">Alpha-9</option>
                <option value="Bravo-3">Bravo-3</option>
                <option value="Gamma-7">Gamma-7</option>
                <option value="Delta-1">Delta-1</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Initial Status</label>
              <div className="flex bg-slate-950 border border-slate-800 rounded-lg p-1">
                <button 
                  type="button"
                  onClick={() => setStatus(HealthStatus.OPTIMAL)}
                  className={`flex-1 py-1 text-[9px] font-black rounded ${status === HealthStatus.OPTIMAL ? 'bg-emerald-600 text-white' : 'text-slate-600'}`}
                >
                  ACTIVE
                </button>
                <button 
                  type="button"
                  onClick={() => setStatus(HealthStatus.UNKNOWN)}
                  className={`flex-1 py-1 text-[9px] font-black rounded ${status === HealthStatus.UNKNOWN ? 'bg-slate-700 text-white' : 'text-slate-600'}`}
                >
                  INACTIVE
                </button>
              </div>
            </div>
          </div>

          <div className="bg-slate-950/50 border border-slate-800 rounded-xl p-4 flex items-start gap-3">
            <Database size={16} className="text-slate-600 shrink-0 mt-0.5" />
            <p className="text-[9px] text-slate-500 leading-relaxed uppercase font-mono">
              Registering this asset will initialize baseline learning protocols. The assigned ID is unique and immutable within the tactical network.
            </p>
          </div>

          <div className="pt-4 flex gap-4">
            <button 
              type="button" 
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-slate-800 hover:bg-slate-800 text-slate-500 font-black text-xs uppercase tracking-widest rounded-xl transition-all"
            >
              Abort
            </button>
            <button 
              type="submit"
              className="flex-1 px-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-black text-xs uppercase tracking-widest rounded-xl transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] flex items-center justify-center gap-2"
            >
              <Check size={16} /> Register Asset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddSoldierModal;
