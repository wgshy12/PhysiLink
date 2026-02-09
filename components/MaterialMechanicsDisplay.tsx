
import React from 'react';
import type { MaterialMechanicsResult } from '../types';
import { MaterialIcon } from './icons';

const DataPoint: React.FC<{ label: string; value: string | number; unit?: string }> = ({ label, value, unit }) => (
  <div className="flex-1 min-w-[120px] bg-slate-900/70 p-3 rounded-lg text-center">
    <p className="text-sm text-slate-400">{label}</p>
    <p className="text-xl font-bold text-slate-100">
      {value} <span className="text-base text-slate-300">{unit}</span>
    </p>
  </div>
);

export const MaterialMechanicsDisplay: React.FC<{ result: MaterialMechanicsResult }> = ({ result }) => {
  return (
    <div className="bg-sky-900/20 border border-sky-700/50 rounded-lg p-6 space-y-4 shadow-lg">
      <div className="flex items-center gap-3">
        <div className="bg-sky-500/20 p-3 rounded-full flex-shrink-0">
          <MaterialIcon className="w-6 h-6 text-sky-400" />
        </div>
        <div>
          <h4 className="text-sky-400 font-bold text-lg uppercase tracking-wider">Advanced Analysis: Material Mechanics</h4>
          <p className="text-sky-100/80">Structural integrity check for material stress and deflection.</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-4 pt-2">
        <DataPoint label="Material" value={result.material_name} />
        <DataPoint label="Young's Modulus" value={result.youngs_modulus_gpa} unit="GPa" />
        <DataPoint label="Max Stress" value={result.max_stress_mpa} unit="MPa" />
        <DataPoint label="Deflection" value={result.estimated_deflection_mm} unit="mm" />
      </div>
      <div className="border-t border-sky-700/50 pt-4">
        <p className="text-sky-100/80 leading-relaxed italic">"{result.warning}"</p>
      </div>
    </div>
  );
};
