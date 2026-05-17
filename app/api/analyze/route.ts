import { NextRequest, NextResponse } from 'next/server';
import { fetchRepoData } from '@/lib/github';
import { generateGuide } from '@/lib/claude';

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json();

    if (!url || typeof url !== 'string') {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    const match = url.match(/github\.com\/([^\/]+)\/([^\/]+)/);
    if (!match) {
      return NextResponse.json({ error: 'Invalid GitHub URL format' }, { status: 400 });
    }

    const owner = match[1];
    const repo = match[2].replace(/\/$/, '');

    const githubData = await fetchRepoData(owner, repo);
    const guide = await generateGuide(githubData);

    return NextResponse.json({ guide });
  } catch (error: any) {
    console.error('Analysis error:', error);
    return NextResponse.json(
      { error: error.message || 'An unexpected error occurred' },
      { status: 500 }
    );
  }
}
