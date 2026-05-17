'use client';

import { useState, FormEvent } from 'react';
import { GitBranch, Sparkles, AlertCircle, ArrowRight, Zap, BookOpen, Users, Bug, Heart, ExternalLink } from 'lucide-react';
import LoadingSteps from '@/components/LoadingSteps';
import GuideRenderer from '@/components/GuideRenderer';

const EXAMPLE_REPOS = [
  'https://github.com/facebook/react',
  'https://github.com/vercel/next.js',
  'https://github.com/tailwindlabs/tailwindcss',
  'https://github.com/microsoft/vscode',
];

export default function Home() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [guide, setGuide] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setLoading(true);
    setGuide(null);
    setError(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: url.trim() }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to analyze repository');
      }

      setGuide(data.guide);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col hero-gradient">
      {/* Header */}
      <header className="w-full px-6 py-4 flex items-center justify-between glass sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-lg text-white">OSS Quick Start</span>
        </div>
        <a
          href="https://github.com/Madinkaa"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors"
        >
          <GitBranch className="w-4 h-4" />
          Madinkaa
          <ExternalLink className="w-3 h-3" />
        </a>
      </header>

      <main className="flex-1 flex flex-col items-center px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        {/* Hero */}
        <div className="text-center mb-14 max-w-3xl mx-auto animate-slide-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
            <Zap className="w-4 h-4" />
            Powered by Claude AI
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6">
            <span className="text-white">Open Source</span>
            <br />
            <span className="gradient-text">Onboarding</span>
            <span className="text-white">, Simplified</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Paste any GitHub repository URL and get an AI-generated Quick Start Guide —
            stack overview, setup instructions, open issues, and where to contribute.
          </p>
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="w-full max-w-2xl mb-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-grow">
              <GitBranch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://github.com/owner/repo"
                className="w-full pl-12 pr-4 py-4 glass-input rounded-xl text-white placeholder-slate-500 focus:outline-none text-base"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30"
            >
              {loading ? (
                <span className="animate-pulse">Analyzing...</span>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Generate Guide
                </>
              )}
            </button>
          </div>
        </form>

        {/* Examples */}
        <div className="flex flex-wrap justify-center gap-2 mb-16 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <span className="text-sm text-slate-500 mr-1 self-center">Try:</span>
          {EXAMPLE_REPOS.map((repo) => (
            <button
              key={repo}
              onClick={() => { setUrl(repo); setGuide(null); setError(null); }}
              className="text-xs sm:text-sm px-3 py-1.5 rounded-full bg-slate-800/60 hover:bg-slate-700/60 text-slate-300 hover:text-white border border-slate-700/50 transition-all"
            >
              {repo.replace('https://github.com/', '')}
            </button>
          ))}
        </div>

        {/* Error */}
        {error && (
          <div className="w-full max-w-2xl mb-8 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-3 text-red-300 animate-slide-up">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <p>{error}</p>
          </div>
        )}

        {/* Loading */}
        {loading && <LoadingSteps />}

        {/* Guide */}
        {guide && (
          <div className="w-full max-w-4xl animate-slide-up">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Your Quick Start Guide</h2>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Heart className="w-4 h-4 text-pink-500" />
                <span>Generated by Claude AI</span>
              </div>
            </div>
            <GuideRenderer content={guide} />
          </div>
        )}

        {/* Features grid (shown when no guide) */}
        {!guide && !loading && (
          <div className="w-full max-w-5xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            {[
              { icon: BookOpen, title: 'Project Overview', desc: 'Tech stack, languages, and what the project does.' },
              { icon: Zap, title: 'Quick Setup', desc: 'Step-by-step local setup from README and configs.' },
              { icon: Bug, title: 'Open Issues', desc: 'Categorized bugs, features, and good first issues.' },
              { icon: Users, title: 'Contributors', desc: 'Top contributors and their focus areas.' },
            ].map((f) => (
              <div key={f.title} className="p-5 rounded-xl glass hover:bg-slate-800/40 transition-all group">
                <f.icon className="w-8 h-8 text-blue-400 mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-white mb-1">{f.title}</h3>
                <p className="text-sm text-slate-400">{f.desc}</p>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="w-full px-6 py-8 border-t border-slate-800/50 mt-auto">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            <span>OSS Quick Start — Built with Next.js + Claude AI</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://github.com/Madinkaa" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              GitHub
            </a>
            <a href="https://anthropic.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              Anthropic
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
