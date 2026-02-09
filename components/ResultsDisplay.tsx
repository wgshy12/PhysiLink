
import React from 'react';
import type { AnalysisResult } from '../types';
import { MetricsDisplay } from './MetricsDisplay';
import { SimpleMarkdownRenderer } from './SimpleMarkdownRenderer';
import { ThermalIcon } from './icons';
import { AdvancedAnalysisDisplay } from './AdvancedAnalysisDisplay';

interface ResultsDisplayProps {
  result: AnalysisResult;
}

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ result }) => {
  return (
    <div className="w-full space-y-6 animate-fade-in">
      {/* Primary Result Container */}
      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 space-y-6 shadow-xl">
        <MetricsDisplay metrics={result.metrics} />
        
        <div className="border-t border-slate-700 pt-6">
          <SimpleMarkdownRenderer markdown={result.analysis} />
        </div>
      </div>
      
      {/* Advanced Analysis Section */}
      {result.advanced_analysis && (
        <AdvancedAnalysisDisplay analysis={result.advanced_analysis} />
      )}

      {/* Thermal Warning Callout */}
      <div className="bg-orange-900/20 border border-orange-700/50 rounded-lg p-6 flex flex-col sm:flex-row gap-4 items-start shadow-lg">
        <div className="bg-orange-500/20 p-3 rounded-full flex-shrink-0">
          <ThermalIcon className="w-6 h-6 text-orange-400" />
        </div>
        <div className="space-y-1">
          <h4 className="text-orange-400 font-bold text-lg uppercase tracking-wider flex items-center gap-2">
            Thermal Limit Warning
          </h4>
          <p className="text-orange-100/80 leading-relaxed italic">
            "{result.thermal_warning}"
          </p>
        </div>
      </div>
    </div>
  );
};
