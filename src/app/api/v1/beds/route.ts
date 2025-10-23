import { NextResponse } from 'next/server';
import { beds } from '@/lib/data';

export async function GET() {
  return NextResponse.json(beds);
}
