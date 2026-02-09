
import React from 'react';
import type { CoGShiftResult } from '../types';
import { CoGIcon } from './icons';

const DataPoint: React.FC<{ label: string; value: string | number; unit?: string }> = ({ label, value, unit }) => (
  <div className="flex-1 min-w-[120px] bg-slate-900/70 p-3 rounded-lg text-center">
    <p className="text-sm text-slate-400">{label}</p>
    <p className="text-xl font-bold text-slate-100">
      {value} <span className="text-base text-slate-300">{unit}</span>
    </p>
  </div>
);

export const CoGShiftDisplay: React.FC<{ result: CoGShiftResult }> = ({ result }) => {
  return (
    <div className="bg-purple-900/20 border border-purple-700/50 rounded-lg p-6 space-y-4 shadow-lg">
      <div className="flex items-center gap-3">
        <div className="bg-purple-500/20 p-3 rounded-full flex-shrink-0">
          <CoGIcon className="w-6 h-6 text-purple-400" />
        </div>
        <div>
          <h4 className="text-purple-400 font-bold text-lg uppercase tracking-wider">Advanced Analysis: Center of Gravity</h4>
          <p className="text-purple-100/80">Dynamic stability check for shifting weight.</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-4 pt-2 justify-center">
        <DataPoint label="CoG Shift" value={result.shift_magnitude_mm} unit="mm" />
      </div>
      <div className="border-t border-purple-700/50 pt-4">
        <p className="text-purple-100/80 leading-relaxed italic">"{result.warning}"</p>
      </div>
    </div>
  );
};
