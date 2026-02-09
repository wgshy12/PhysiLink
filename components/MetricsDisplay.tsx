
import React from 'react';
import type { AnalysisMetrics, LogicType } from '../types';
import { TorqueIcon, PowerIcon, TensionIcon, InfoIcon } from './icons';

interface MetricCardProps {
  label: string;
  value: string | number;
  unit?: string;
  className?: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ label, value, unit, className }) => (
  <div className={`bg-slate-900/70 p-4 rounded-lg text-center ${className}`}>
    <p className="text-sm text-slate-400">{label}</p>
    <p className="text-2xl font-bold text-yellow-400">
      {value} <span className="text-lg text-slate-300">{unit}</span>
    </p>
  </div>
);

const logicTypeDetails: Record<LogicType, { label: string; icon: React.FC<{className?: string}>; color: string }> = {
  torque_validation: { label: "Torque Validation", icon: TorqueIcon, color: "text-cyan-400" },
  power_validation: { label: "Power Validation", icon: PowerIcon, color: "text-lime-400" },
  tension_validation: { label: "Tension Validation", icon: TensionIcon, color: "text-orange-400" },
};

export const MetricsDisplay: React.FC<{ metrics: AnalysisMetrics }> = ({ metrics }) => {
  const details = logicTypeDetails[metrics.logic_type];

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-4 items-start">
        <div className="flex items-center gap-3 bg-slate-900/70 p-3 rounded-lg flex-shrink-0">
          <details.icon className={`w-8 h-8 ${details.color}`} />
          <div>
            <p className="font-bold text-lg leading-tight text-slate-100">{details.label}</p>
            <p className="text-sm text-slate-400 leading-tight">Physics Analysis Type</p>
          </div>
        </div>
        <div className="bg-slate-900/70 p-3 rounded-lg flex-grow flex items-center gap-3 w-full">
            <InfoIcon className="w-8 h-8 text-slate-400 flex-shrink-0" />
            <div>
                 <p className="font-bold text-lg leading-tight text-slate-100">{metrics.intent}</p>
                 <p className="text-sm text-slate-400 leading-tight">User Intent</p>
            </div>
        </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <MetricCard label="Mass" value={metrics.params.mass} unit="kg" />
        <MetricCard label="Length / Distance" value={metrics.params.length} unit="m" />
        {metrics.params.velocity !== undefined && (
          <MetricCard label="Velocity" value={metrics.params.velocity} unit="m/s" />
        )}
        <MetricCard label="Safety Factor" value={metrics.params.safety_factor} unit="x" />
      </div>
    </div>
  );
};
