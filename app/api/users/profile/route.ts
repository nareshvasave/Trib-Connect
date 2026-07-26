import { NextResponse } from 'next/server';
import { CURRENT_USER } from '@/lib/mock-data';

export async function GET() {
  return NextResponse.json({
    success: true,
    data: CURRENT_USER,
  });
}

export async function PUT(req: Request) {
  try {
    const body = await req.json();
    const updatedUser = {
      ...CURRENT_USER,
      ...body,
      updatedAt: new Date().toISOString(),
    };

    return NextResponse.json({
      success: true,
      message: 'Profile updated successfully',
      data: updatedUser,
    });
  } catch (err) {
    return NextResponse.json({ success: false, error: 'Invalid profile payload' }, { status: 400 });
  }
}
