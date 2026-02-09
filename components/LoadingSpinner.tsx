
import React from 'react';
import { BoltIcon } from './icons';

export const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-8 animate-fade-in">
      <BoltIcon className="w-12 h-12 text-yellow-400 animate-pulse" />
      <p className="text-slate-400">Analyzing physics... Please wait.</p>
    </div>
  );
};
