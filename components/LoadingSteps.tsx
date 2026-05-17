'use client';

import { useEffect, useState } from 'react';
import { Loader2, CheckCircle2, GitBranch, Code2, Search, Users, Brain, FileText } from 'lucide-react';

const steps = [
  { label: 'Fetching repository metadata...', icon: GitBranch },
  { label: 'Analyzing languages & structure...', icon: Code2 },
  { label: 'Reading open issues...', icon: Search },
  { label: 'Identifying top contributors...', icon: Users },
  { label: 'Consulting with AI...', icon: Brain },
  { label: 'Generating your guide...', icon: FileText },
];

export default function LoadingSteps() {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= steps.length - 1) return prev;
        return prev + 1;
      });
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-lg mx-auto p-8 space-y-3">
      {steps.map((step, index) => {
        const Icon = step.icon;
        const isDone = index < currentStep;
        const isActive = index === currentStep;
        const isPending = index > currentStep;

        return (
          <div
            key={step.label}
            className={`flex items-center gap-4 p-3 rounded-xl transition-all duration-500 ${
              isActive
                ? 'bg-blue-500/10 border border-blue-500/20'
                : isDone
                ? 'bg-green-500/5 border border-green-500/10'
                : 'bg-slate-800/30 border border-transparent'
            }`}
          >
            <div className="w-8 h-8 flex items-center justify-center flex-shrink-0">
              {isDone ? (
                <CheckCircle2 className="w-5 h-5 text-green-400" />
              ) : isActive ? (
                <Loader2 className="w-5 h-5 text-blue-400 animate-spin" />
              ) : (
                <div className="w-5 h-5 rounded-full border-2 border-slate-700" />
              )}
            </div>
            <div className="flex items-center gap-2">
              <Icon className={`w-4 h-4 ${isActive ? 'text-blue-400' : isDone ? 'text-green-400/70' : 'text-slate-600'}`} />
              <span
                className={`text-sm font-medium transition-colors duration-500 ${
                  isActive ? 'text-blue-300' : isDone ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                {step.label}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
