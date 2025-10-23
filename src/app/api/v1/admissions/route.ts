import { NextResponse } from 'next/server';
import { referrals } from '@/lib/data';

export async function GET() {
  const pendingAdmissions = referrals.filter(
    (r) => r.status === 'pending-admission'
  );
  return NextResponse.json(pendingAdmissions);
}
