'use client';

import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/cjs/styles/prism';
import { Copy, Check, Download } from 'lucide-react';
import { useState } from 'react';

interface GuideRendererProps {
  content: string;
}

export default function GuideRenderer({ content }: GuideRendererProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'quick-start-guide.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="relative w-full">
      {/* Toolbar */}
      <div className="flex items-center justify-end gap-2 mb-4">
        <button
          onClick={handleDownload}
          className="flex items-center gap-2 px-3 py-1.5 bg-slate-800/60 hover:bg-slate-700/60 text-slate-300 text-sm rounded-lg transition-colors border border-slate-700/50"
        >
          <Download className="w-4 h-4" />
          Download .md
        </button>
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 px-3 py-1.5 bg-slate-800/60 hover:bg-slate-700/60 text-slate-300 text-sm rounded-lg transition-colors border border-slate-700/50"
        >
          {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied!' : 'Copy guide'}
        </button>
      </div>

      <div className="guide-card p-6 sm:p-10 rounded-2xl text-slate-300">
        <ReactMarkdown
          components={{
            h2: ({ children }) => (
              <h2 className="text-2xl sm:text-3xl font-bold text-white mt-10 mb-5 border-b border-slate-700/50 pb-3 flex items-center gap-2">
                {children}
              </h2>
            ),
            h3: ({ children }) => (
              <h3 className="text-xl font-semibold text-slate-100 mt-8 mb-3">
                {children}
              </h3>
            ),
            p: ({ children }) => <p className="mb-4 leading-relaxed text-slate-300">{children}</p>,
            ul: ({ children }) => <ul className="list-disc pl-6 mb-4 space-y-2">{children}</ul>,
            ol: ({ children }) => <ol className="list-decimal pl-6 mb-4 space-y-2">{children}</ol>,
            li: ({ children }) => <li className="text-slate-300">{children}</li>,
            a: ({ href, children }) => (
              <a
                href={href}
                className="text-blue-400 hover:text-blue-300 underline decoration-blue-400/30 underline-offset-2 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                {children}
              </a>
            ),
            code({ node, inline, className, children, ...props }: any) {
              const match = /language-(\w+)/.exec(className || '');
              return !inline && match ? (
                <div className="my-4 rounded-xl overflow-hidden border border-slate-700/50">
                  <div className="bg-slate-950 px-4 py-2 flex items-center justify-between">
                    <span className="text-xs text-slate-500 font-mono">{match[1]}</span>
                  </div>
                  <SyntaxHighlighter
                    style={vscDarkPlus}
                    language={match[1]}
                    PreTag="div"
                    customStyle={{ margin: 0, borderRadius: 0, background: '#020617' }}
                    {...props}
                  >
                    {String(children).replace(/\n$/, '')}
                  </SyntaxHighlighter>
                </div>
              ) : (
                <code
                  className="bg-slate-800/80 px-1.5 py-0.5 rounded-md text-sm text-blue-300 font-mono border border-slate-700/30"
                  {...props}
                >
                  {children}
                </code>
              );
            },
            pre: ({ children }) => <pre className="my-0">{children}</pre>,
            blockquote: ({ children }) => (
              <blockquote className="border-l-4 border-purple-500/60 pl-5 italic text-slate-400 my-5 bg-purple-500/5 py-3 pr-4 rounded-r-lg">
                {children}
              </blockquote>
            ),
            strong: ({ children }) => <strong className="text-white font-semibold">{children}</strong>,
            hr: () => <hr className="my-8 border-slate-800" />,
            table: ({ children }) => (
              <div className="overflow-x-auto my-4 rounded-xl border border-slate-700/50">
                <table className="w-full text-sm">{children}</table>
              </div>
            ),
            thead: ({ children }) => <thead className="bg-slate-800/60">{children}</thead>,
            th: ({ children }) => <th className="px-4 py-3 text-left text-slate-200 font-semibold border-b border-slate-700/50">{children}</th>,
            td: ({ children }) => <td className="px-4 py-3 text-slate-300 border-b border-slate-800/50">{children}</td>,
            tr: ({ children }) => <tr className="hover:bg-slate-800/20 transition-colors">{children}</tr>,
          }}
        >
          {content}
        </ReactMarkdown>
      </div>
    </div>
  );
}
