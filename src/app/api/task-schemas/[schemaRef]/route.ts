import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ schemaRef: string }> },
) {
  const { schemaRef } = await params;
  const filePath = path.join(
    process.cwd(),
    'src/ui-schema-data',
    `schema-${schemaRef}.json`,
  );

  try {
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const data = JSON.parse(fileContents);
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: 'Schema not found' }, { status: 404 });
  }
}
