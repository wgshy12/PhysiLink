
import React from 'react';
import type { AdvancedAnalysis } from '../types';
import { MaterialMechanicsDisplay } from './MaterialMechanicsDisplay';
import { CoGShiftDisplay } from './CoGShiftDisplay';
import { AerodynamicsDisplay } from './AerodynamicsDisplay';

interface AdvancedAnalysisDisplayProps {
  analysis: AdvancedAnalysis;
}

export const AdvancedAnalysisDisplay: React.FC<AdvancedAnalysisDisplayProps> = ({ analysis }) => {
  switch (analysis.analysis_type) {
    case 'material_mechanics':
      return <MaterialMechanicsDisplay result={analysis} />;
    case 'cog_shift':
      return <CoGShiftDisplay result={analysis} />;
    case 'aerodynamics':
      return <AerodynamicsDisplay result={analysis} />;
    default:
      return null;
  }
};
