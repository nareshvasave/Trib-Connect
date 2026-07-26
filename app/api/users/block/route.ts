import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { targetUserId, action } = body; // BLOCK, UNBLOCK, MUTE

    return NextResponse.json({
      success: true,
      message: `User ${targetUserId} has been ${action.toLowerCase()}ed`,
      targetUserId,
      status: action,
    });
  } catch (err) {
    return NextResponse.json({ success: false, error: 'Operation failed' }, { status: 400 });
  }
}
