import { NextResponse } from 'next/server';
import { createPaymentOrder } from '@/lib/payment';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { amount, gateway } = body;

    const order = createPaymentOrder(amount || 1000, gateway || 'RAZORPAY');

    return NextResponse.json({
      success: true,
      data: order,
    });
  } catch (err) {
    return NextResponse.json({ success: false, error: 'Checkout failed' }, { status: 400 });
  }
}
