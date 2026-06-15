import { NextResponse } from 'next/server';
import { getSalaryEntryById } from '@/lib/data/salaries';

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const entry = await getSalaryEntryById(id);

  if (!entry) {
    return NextResponse.json({ error: 'Salary entry not found' }, { status: 404 });
  }

  return NextResponse.json({ data: entry });
}
