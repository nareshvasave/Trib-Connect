import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { targetUserId, action } = body;

    return NextResponse.json({
      success: true,
      message: action === 'UNFOLLOW' ? 'Unfollowed user' : 'Following user',
      targetUserId,
      isFollowing: action !== 'UNFOLLOW',
    });
  } catch (err) {
    return NextResponse.json({ success: false, error: 'Follow request failed' }, { status: 400 });
  }
}
