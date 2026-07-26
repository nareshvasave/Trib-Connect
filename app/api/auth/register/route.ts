import { NextResponse } from 'next/server';
import { generateJWT } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const newUser = {
      id: `usr_${Date.now()}`,
      name: body.name || 'New Tribal Member',
      username: body.username || 'user_adivasi',
      email: body.email || 'user@adivasiconnect.org',
      tribe: body.tribe || 'Munda',
      role: 'USER' as const,
      isVerified: false,
    };

    const token = generateJWT(newUser);

    return NextResponse.json(
      {
        success: true,
        message: 'Account created successfully',
        token,
        user: newUser,
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json({ success: false, error: 'Registration failed' }, { status: 400 });
  }
}
