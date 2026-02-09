
import React from 'react';
import type { AuditResult, Verdict } from '../types';
import { SimpleMarkdownRenderer } from './SimpleMarkdownRenderer';
import { 
  ShieldCheckIcon, 
  ExclamationTriangleIcon, 
  SkullIcon,
  MagnifyingGlassIcon,
  ClipboardDocumentCheckIcon,
  ChartBarIcon
} from './icons';
import { LogicLayerDisplay } from './LogicLayerDisplay';

const verdictDetails: Record<Verdict, {
  label: string;
  icon: React.FC<{className?: string}>;
  containerClasses: string;
  iconClasses: string;
}> = {
  CERTIFIED: {
    label: "Design Certified",
    icon: ShieldCheckIcon,
    containerClasses: "bg-green-500/10 border-green-500/50",
    iconClasses: "text-green-400",
  },
  CAUTION: {
    label: "Caution Advised",
    icon: ExclamationTriangleIcon,
    containerClasses: "bg-yellow-500/10 border-yellow-500/50",
    iconClasses: "text-yellow-400",
  },
  CRITICAL: {
    label: "Critical Failure Risk",
    icon: SkullIcon,
    containerClasses: "bg-red-500/10 border-red-500/50",
    iconClasses: "text-red-400",
  },
};

const VerdictDisplay: React.FC<{ verdict: Verdict }> = ({ verdict }) => {
  const details = verdictDetails[verdict];
  return (
    <div className={`border rounded-lg p-4 flex items-center justify-center gap-4 ${details.containerClasses}`}>
      <details.icon className={`w-10 h-10 ${details.iconClasses}`} />
      <h2 className={`text-2xl font-bold ${details.iconClasses}`}>{details.label}</h2>
    </div>
  );
};

const DataPoint: React.FC<{ label: string; value: string | number; unit?: string }> = ({ label, value, unit }) => (
  <div className="flex-1 min-w-[120px] bg-slate-900/70 p-3 rounded-lg text-center">
    <p className="text-sm text-slate-400">{label}</p>
    <p className="text-xl font-bold text-slate-100">
      {value} <span className="text-base text-slate-300">{unit}</span>
    </p>
  </div>
);

export const AuditReportDisplay: React.FC<{ result: AuditResult }> = ({ result }) => {
  return (
    <div className="w-full space-y-6 animate-fade-in">
      {/* Verdict */}
      <VerdictDisplay verdict={result.deterministic_verdict} />

      {/* Main Report Body */}
      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 space-y-6 shadow-xl">
        
        {/* Hidden Trap Analysis */}
        <div className="space-y-3">
            <div className="flex items-center gap-3">
                <MagnifyingGlassIcon className="w-6 h-6 text-cyan-400" />
                <h3 className="text-xl font-bold text-cyan-400">Hidden Trap Analysis</h3>
            </div>
            <SimpleMarkdownRenderer markdown={result.hidden_trap_analysis} />
        </div>

        {/* Key Parameters */}
        <div className="space-y-3 border-t border-slate-700 pt-6">
            <div className="flex items-center gap-3">
                <ChartBarIcon className="w-6 h-6 text-slate-400" />
                <h3 className="text-lg font-semibold text-slate-300">Key Parameters</h3>
            </div>
            <div className="flex flex-wrap gap-4">
                <DataPoint label="Total Mass" value={result.params.total_mass_kg} unit="kg" />
                <DataPoint label="Max Reach" value={result.params.max_reach_m} unit="m" />
                <DataPoint label="Duty Cycle" value={result.params.duty_cycle_percent} unit="%" />
                <DataPoint label="Surge Factor" value={result.dynamic_surge_factor} unit="x" />
            </div>
        </div>

        {/* Safety Requirements */}
        <div className="space-y-3 border-t border-slate-700 pt-6">
            <div className="flex items-center gap-3">
                <ClipboardDocumentCheckIcon className="w-6 h-6 text-slate-400" />
                <h3 className="text-lg font-semibold text-slate-300">Mandatory Safety Requirements</h3>
            </div>
            {result.safety_requirements.length > 0 ? (
                <ul className="list-disc list-inside space-y-1">
                    {result.safety_requirements.map((req, index) => (
                        <li key={index} className="text-slate-300">{req.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</li>
                    ))}
                </ul>
            ) : (
                <p className="text-slate-400 italic">No specific safety mechanisms were identified as mandatory for this design.</p>
            )}
        </div>
      </div>
      
      {/* Logic Layer Display */}
      <LogicLayerDisplay />
    </div>
  );
};