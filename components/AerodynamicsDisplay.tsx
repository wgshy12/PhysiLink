
import React from 'react';
import type { AerodynamicsResult } from '../types';
import { AeroIcon } from './icons';

const DataPoint: React.FC<{ label: string; value: string | number; unit?: string }> = ({ label, value, unit }) => (
  <div className="flex-1 min-w-[120px] bg-slate-900/70 p-3 rounded-lg text-center">
    <p className="text-sm text-slate-400">{label}</p>
    <p className="text-xl font-bold text-slate-100">
      {value} <span className="text-base text-slate-300">{unit}</span>
    </p>
  </div>
);

export const AerodynamicsDisplay: React.FC<{ result: AerodynamicsResult }> = ({ result }) => {
  return (
    <div className="bg-teal-900/20 border border-teal-700/50 rounded-lg p-6 space-y-4 shadow-lg">
      <div className="flex items-center gap-3">
        <div className="bg-teal-500/20 p-3 rounded-full flex-shrink-0">
          <AeroIcon className="w-6 h-6 text-teal-400" />
        </div>
        <div>
          <h4 className="text-teal-400 font-bold text-lg uppercase tracking-wider">Advanced Analysis: Aerodynamics</h4>
          <p className="text-teal-100/80">Air resistance check for non-solid surfaces.</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-4 pt-2">
        <DataPoint label="Porosity" value={result.porosity_percentage} unit="%" />
        <DataPoint label="Drag Coefficient" value={result.estimated_drag_coefficient.toFixed(2)} />
        <DataPoint label="Aero Force" value={result.aerodynamic_force_n.toFixed(2)} unit="N" />
      </div>
      <div className="border-t border-teal-700/50 pt-4">
        <p className="text-teal-100/80 leading-relaxed italic">"{result.warning}"</p>
      </div>
    </div>
  );
};
