
import React from 'react';
import { BoltIcon } from './icons';

export const Header: React.FC = () => {
  return (
    <header className="w-full max-w-4xl mx-auto text-center">
      <div className="flex items-center justify-center gap-4 mb-2">
        <BoltIcon className="w-10 h-10 text-cyan-400" />
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-sky-500">
          PhysiLink Engineering Auditor
        </h1>
      </div>
      <p className="text-slate-400 max-w-2xl mx-auto">
        Stress-testing hardware designs to uncover hidden deterministic failures before they happen.
      </p>
    </header>
  );
};
