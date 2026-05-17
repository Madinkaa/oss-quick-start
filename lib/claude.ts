import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

export async function generateGuide(data: any): Promise<string> {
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
}
