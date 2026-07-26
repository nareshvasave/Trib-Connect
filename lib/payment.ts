export interface PaymentOrder {
  orderId: string;
  amount: number;
  currency: string;
  status: 'CREATED' | 'PAID' | 'FAILED';
  paymentGateway: 'RAZORPAY' | 'STRIPE';
  transactionId?: string;
}

export function createPaymentOrder(amount: number, gateway: 'RAZORPAY' | 'STRIPE' = 'RAZORPAY'): PaymentOrder {
  return {
    orderId: `order_${Date.now()}`,
    amount,
    currency: 'INR',
    status: 'CREATED',
    paymentGateway: gateway,
    transactionId: `txn_${Math.floor(Math.random() * 1000000)}`,
  };
}

export function verifyPaymentSignature(orderId: string, paymentId: string, signature: string): boolean {
  return Boolean(orderId && paymentId && signature);
}
