import { NextResponse } from 'next/server';
import taskDataJSON from '@/ui-schema-data/task-data.json';
import { FormData } from '@/common/types';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ taskId: string }> },
) {
  const { taskId } = await params;

  const dataMap = taskDataJSON as unknown as Record<string, FormData>;
  const data = dataMap[taskId];

  if (data) {
    return NextResponse.json(data);
  } else {
    // NOTE - For tasks not listed, render the schema with empty/default field values
    return NextResponse.json({});
  }
}
