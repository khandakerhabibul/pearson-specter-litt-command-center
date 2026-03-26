import { NextResponse } from 'next/server';
import userJSON from '@/ui-schema-data/user.json';

export async function GET() {
  return NextResponse.json(userJSON);
}
