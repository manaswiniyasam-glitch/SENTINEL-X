
import React from 'react';
import { Settings, Save, RefreshCw } from 'lucide-react';

interface Thresholds {
  heartRate: { min: number; max: number };
  temperature: { min: number; max: number };
  spo2: { min: number; max: number };
  oxygen: { min: number; max: number };
  toxicGas: { max: number };
}

interface SettingsPanelProps {
  thresholds: Thresholds;
  onUpdate: (newThresholds: Thresholds) => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ thresholds, onUpdate }) => {
  const [localThresholds, setLocalThresholds] = React.useState(thresholds);

  const handleChange = (category: keyof Thresholds, key: string, value: string) => {
    const val = parseFloat(value);
    setLocalThresholds(prev => ({
      ...prev,
      [category]: typeof prev[category] === 'object' && 'max' in (prev[category] as any) 
        ? { ...(prev[category] as any), [key]: val }
        : val
    }));
  };

  return (
    <div className="flex-1 p-8 overflow-y-auto bg-slate-950/30">
      <div className="max-w-2xl mx-auto space-y-8">
        <header className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <Settings className="text-cyan-400" />
            <h2 className="text-xl font-bold uppercase tracking-widest text-white">Tactical Configuration</h2>
          </div>
          <button 
            onClick={() => onUpdate(localThresholds)}
            className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white px-4 py-2 rounded font-bold text-xs transition-colors"
          >
            <Save size={16} /> APPLY CHANGES
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ThresholdCard 
            title="Heart Rate (BPM)"
            min={localThresholds.heartRate.min}
            max={localThresholds.heartRate.max}
            onMinChange={(v) => handleChange('heartRate', 'min', v)}
            onMaxChange={(v) => handleChange('heartRate', 'max', v)}
          />
          <ThresholdCard 
            title="Oxygen Saturation (%)"
            min={localThresholds.spo2.min}
            max={localThresholds.spo2.max}
            onMinChange={(v) => handleChange('spo2', 'min', v)}
            onMaxChange={(v) => handleChange('spo2', 'max', v)}
          />
          <ThresholdCard 
            title="Environmental Oxygen (%)"
            min={localThresholds.oxygen.min}
            max={localThresholds.oxygen.max}
            onMinChange={(v) => handleChange('oxygen', 'min', v)}
            onMaxChange={(v) => handleChange('oxygen', 'max', v)}
          />
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-lg space-y-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Toxic Gas Threshold (ppm)</h3>
            <div className="space-y-2">
              <label className="text-[10px] text-slate-500 uppercase">Alert Max</label>
              <input 
                type="number" 
                value={localThresholds.toxicGas.max}
                onChange={(e) => handleChange('toxicGas', 'max', e.target.value)}
                className="w-full bg-slate-805 border border-slate-700 rounded px-3 py-2 text-white font-mono"
              />
            </div>
          </div>
        </div>

        <div className="bg-slate-900/50 border border-cyan-900/30 p-4 rounded-lg text-slate-400 text-xs italic leading-relaxed">
          * These thresholds determine the "Warning" and "Critical" status levels of operatives in the field. 
          AI Analysis will also factor these baseline values into its risk assessment logic.
        </div>
      </div>
    </div>
  );
};

const ThresholdCard = ({ title, min, max, onMinChange, onMaxChange }: any) => (
  <div className="bg-slate-900 border border-slate-800 p-4 rounded-lg space-y-4">
    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">{title}</h3>
    <div className="grid grid-cols-2 gap-4">
      <div className="space-y-2">
        <label className="text-[10px] text-slate-500 uppercase tracking-tighter">Min Threshold</label>
        <input 
          type="number" 
          value={min} 
          onChange={(e) => onMinChange(e.target.value)}
          className="w-full bg-slate-950 border border-slate-700 rounded px-3 py-2 text-white font-mono"
        />
      </div>
      <div className="space-y-2">
        <label className="text-[10px] text-slate-500 uppercase tracking-tighter">Max Threshold</label>
        <input 
          type="number" 
          value={max}
          onChange={(e) => onMaxChange(e.target.value)}
          className="w-full bg-slate-950 border border-slate-700 rounded px-3 py-2 text-white font-mono"
        />
      </div>
    </div>
  </div>
);

export default SettingsPanel;
