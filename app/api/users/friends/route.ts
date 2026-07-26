import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { receiverId, action } = body; // SEND, ACCEPT, REJECT

    return NextResponse.json({
      success: true,
      message: `Friend request ${action.toLowerCase()}ed successfully`,
      receiverId,
      status: action === 'ACCEPT' ? 'ACCEPTED' : action === 'REJECT' ? 'REJECTED' : 'PENDING',
    });
  } catch (err) {
    return NextResponse.json({ success: false, error: 'Friend request failed' }, { status: 400 });
  }
}
