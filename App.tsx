
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { InputForm } from './components/InputForm';
import { AuditReportDisplay } from './components/AuditReportDisplay';
import { getPhysicsAnalysis } from './services/geminiService';
import type { AuditResult } from './types';
import { LoadingSpinner } from './components/LoadingSpinner';

const App: React.FC = () => {
  const [userInput, setUserInput] = useState<string>('');
  const [result, setResult] = useState<AuditResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async () => {
    if (!userInput.trim()) {
      setError('Please describe the hardware design to be audited.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const analysisResult = await getPhysicsAnalysis(userInput);
      setResult(analysisResult);
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(`Failed to complete audit. ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  }, [userInput]);
  
  const examplePrompts = [
    "A 3-meter tall robotic arm that lifts 15kg repeatedly for a 30-minute work cycle.",
    "A skid-steer rover that needs to accelerate quickly on a high-friction surface.",
    "A vertical winch system to lift a 50kg payload without a self-locking gearbox."
  ];

  const handleExampleClick = (prompt: string) => {
    setUserInput(prompt);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <Header />
      <main className="w-full max-w-4xl mx-auto flex flex-col gap-8 mt-8">
        <InputForm 
          userInput={userInput}
          setUserInput={setUserInput}
          onSubmit={handleSubmit}
          isLoading={isLoading}
        />

        <div className="flex flex-wrap justify-center gap-2 sm:gap-4">
          <span className="text-slate-400 self-center text-sm">Stress-test examples:</span>
          {examplePrompts.map((prompt, index) => (
            <button
              key={index}
              onClick={() => handleExampleClick(prompt)}
              disabled={isLoading}
              className="px-3 py-1 bg-slate-700/50 text-slate-300 rounded-full text-xs sm:text-sm hover:bg-slate-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {prompt.split(' ').slice(0, 3).join(' ')}...
            </button>
          ))}
        </div>
        
        {isLoading && <LoadingSpinner />}
        {error && <div className="bg-red-900/50 border border-red-700 text-red-300 p-4 rounded-lg text-center animate-fade-in">{error}</div>}
        {result && !isLoading && <AuditReportDisplay result={result} />}
      </main>
      <footer className="w-full max-w-4xl mx-auto text-center text-slate-500 text-sm py-8 mt-auto">
        <p>This audit uses advanced physics models for pre-production analysis. Always consult a certified professional engineer for safety-critical systems.</p>
      </footer>
    </div>
  );
};

export default App;
