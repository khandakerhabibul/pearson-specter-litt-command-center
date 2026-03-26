import { NextResponse } from 'next/server';
import tasksJSON from '@/ui-schema-data/tasks.json';

export async function GET() {
  return NextResponse.json(tasksJSON);
}
