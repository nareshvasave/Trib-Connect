import { NextResponse } from 'next/server';
import { MOCK_POSTS } from '@/lib/mock-data';

export async function GET() {
  return NextResponse.json({
    success: true,
    data: MOCK_POSTS,
    total: MOCK_POSTS.length,
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const newPost = {
      id: `pst_${Date.now()}`,
      ...body,
      createdAt: 'Just now',
      reactions: [{ type: 'LOVE', count: 1 }],
      commentsCount: 0,
      sharesCount: 0,
    };
    return NextResponse.json({ success: true, data: newPost }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Invalid payload' }, { status: 400 });
  }
}
