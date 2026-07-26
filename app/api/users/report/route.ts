import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { targetType, targetId, reason } = body;

    const reportRecord = {
      id: `rep_${Date.now()}`,
      targetType,
      targetId,
      reason,
      status: 'PENDING',
      createdAt: new Date().toISOString(),
    };

    return NextResponse.json(
      {
        success: true,
        message: 'Report submitted to moderation queue',
        data: reportRecord,
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json({ success: false, error: 'Report submission failed' }, { status: 400 });
  }
}
