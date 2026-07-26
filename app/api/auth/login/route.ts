import { NextResponse } from 'next/server';
import { generateJWT } from '@/lib/auth';
import { CURRENT_USER } from '@/lib/mock-data';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, password } = body;

    const token = generateJWT(CURRENT_USER);

    return NextResponse.json({
      success: true,
      message: 'Login successful',
      token,
      user: CURRENT_USER,
    });
  } catch (err) {
    return NextResponse.json({ success: false, error: 'Authentication failed' }, { status: 400 });
  }
}
