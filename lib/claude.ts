import Anthropic from '@anthropic-ai/sdk';
import { GitHubData } from './github';

const anthropic = process.env.ANTHROPIC_API_KEY
  ? new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
  : null;

export async function generateGuide(data: GitHubData): Promise<string> {
  if (!anthropic) {
    console.warn('[MOCK] ANTHROPIC_API_KEY not set — falling back to mock guide.');
    return generateMockGuide(data);
  }

  try {
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4000,
      system: `You are an expert open-source contributor and developer advocate.
Given GitHub repository data, generate a concise Quick Start Guide in markdown.
Structure your response with exactly these sections:
## 🚀 Project Overview
## ⚡ Quick Start
## 🐛 Current Issues Analysis
## 🤝 Where You Can Help
## 👥 Active Contributors

Be specific, practical, and encouraging. Focus on lowering the barrier to contribution.`,
      messages: [
        {
          role: 'user',
          content: `Please analyze this GitHub repository data and generate a Quick Start Guide:\n\n${JSON.stringify(data, null, 2)}`,
        },
      ],
    });

    if (response.content[0].type === 'text') {
      return response.content[0].text;
    }
    throw new Error('Unexpected response type from Claude');
  } catch (error: any) {
    console.warn('[MOCK] Claude API failed — falling back to mock guide.', error.message || error);
    return generateMockGuide(data);
  }
}

function generateMockGuide(data: GitHubData): string {
  const { repo, languages, issues, contributors, readme } = data;

  // ── Helpers ──────────────────────────────────────────
  const fmtDate = (d: string) =>
    d ? new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'N/A';

  const langBars = () => {
    const total = Object.values(languages).reduce((a, b) => a + b, 0) || 1;
    return Object.entries(languages)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 6)
      .map(([lang, bytes]) => {
        const pct = ((bytes / total) * 100).toFixed(1);
        return `- **${lang}** — ${pct}%`;
      })
      .join('\n');
  };

  const extractQuickStart = () => {
    if (!readme) return '> README not available. Check the repository for installation instructions.';
    // Try to grab "Installation" or "Getting Started" section
    const sections = readme.split(/\n#{2,3}\s+/i);
    for (const section of sections) {
      const lower = section.toLowerCase();
      if (
        lower.includes('install') ||
        lower.includes('getting started') ||
        lower.includes('quick start') ||
        lower.includes('setup')
      ) {
        const lines = section.split('\n').slice(1);
        if (lines.length > 0) return lines.join('\n').trim().slice(0, 1200);
      }
    }
    // Fallback: first 800 chars of readme
    return readme.slice(0, 800).trim();
  };

  const issueGroups = () => {
    const bugs = issues.filter((i) =>
      (i.labels || []).some((l: any) => (l.name || '').toLowerCase().includes('bug'))
    );
    const features = issues.filter((i) =>
      (i.labels || []).some((l: any) =>
        ['enhancement', 'feature'].some((k) => (l.name || '').toLowerCase().includes(k))
      )
    );
    const goodFirst = issues.filter((i) =>
      (i.labels || []).some((l: any) =>
        (l.name || '').toLowerCase().includes('good first issue')
      )
    );
    const other = issues.filter((i) => ![...bugs, ...features, ...goodFirst].includes(i));

    const fmt = (arr: any[]) =>
      arr.length
        ? arr
            .slice(0, 8)
            .map(
              (i) =>
                `- [#${i.number}](${i.html_url}) ${i.title} ${
                  (i.labels || []).map((l: any) => `\`${l.name}\``).join(' ') || ''
                }`
            )
            .join('\n')
        : '> No issues in this category.';

    return {
      bugs: fmt(bugs),
      features: fmt(features),
      goodFirst: fmt(goodFirst),
      other: fmt(other),
    };
  };

  const helpSection = () => {
    const goodFirst = issues.filter((i) =>
      (i.labels || []).some((l: any) => (l.name || '').toLowerCase().includes('good first issue'))
    );
    const docs = issues.filter((i) =>
      (i.labels || []).some((l: any) =>
        ['documentation', 'docs'].some((k) => (l.name || '').toLowerCase().includes(k))
      )
    );

    let out = '';
    if (goodFirst.length) {
      out += `### 🌱 Good First Issues\nThese are great starting points for new contributors:\n\n`;
      out += goodFirst
        .slice(0, 5)
        .map(
          (i) =>
            `- [#${i.number}](${i.html_url}) ${i.title}`
        )
        .join('\n');
      out += '\n\n';
    }
    if (docs.length) {
      out += `### 📝 Documentation Help\nImproving docs is one of the best ways to contribute:\n\n`;
      out += docs
        .slice(0, 5)
        .map(
          (i) =>
            `- [#${i.number}](${i.html_url}) ${i.title}`
        )
        .join('\n');
      out += '\n\n';
    }
    if (!goodFirst.length && !docs.length) {
      out += '> No labeled beginner issues found. Browse the open issues and pick one that matches your skills!\n';
    }
    return out;
  };

  const contribSection = () => {
    if (!contributors.length) return '> No contributor data available.';
    return contributors
      .map(
        (c) =>
          `- [@${c.login}](${c.html_url}) — ${c.contributions} contributions${
            c.type === 'User' ? '' : ` (${c.type})`
          }`
      )
      .join('\n');
  };

  const groups = issueGroups();

  return `## 🚀 Project Overview

**${repo.full_name}**
${repo.description || 'No description provided.'}

| Stat | Value |
|------|-------|
| ⭐ Stars | ${repo.stargazers_count.toLocaleString()} |
| 🍴 Forks | ${repo.forks_count.toLocaleString()} |
| 🐛 Open Issues | ${repo.open_issues_count.toLocaleString()} |
| 👥 Watchers | ${repo.watchers_count.toLocaleString()} |
| 📅 Created | ${fmtDate(repo.created_at)} |
| 🔄 Last Updated | ${fmtDate(repo.updated_at)} |

### Tech Stack
${langBars() || '> No language data available.'}

${repo.topics?.length ? `### Topics\n${repo.topics.map((t: string) => `\`${t}\``).join(' ')}\n` : ''}

---

## ⚡ Quick Start

${extractQuickStart()}

---

## 🐛 Current Issues Analysis

### 🪲 Bugs
${groups.bugs}

### ✨ Features & Enhancements
${groups.features}

### 🌱 Good First Issues
${groups.goodFirst}

### 📋 Other Open Issues
${groups.other}

---

## 🤝 Where You Can Help

${helpSection()}

---

## 👥 Active Contributors

${contribSection()}

---

> ⚠️ **Demo Mode:** This guide was generated from raw GitHub data without AI analysis. For an AI-enhanced guide, add a valid \`ANTHROPIC_API_KEY\`.
`;
}
