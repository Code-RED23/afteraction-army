import { NextRequest, NextResponse } from 'next/server';
import { createSalaryEntry, getSalaryEntries } from '@/lib/data/salaries';
import { parseSalaryQueryParams } from '@/lib/query-params';
import { salarySubmissionSchema } from '@/lib/validation/salary-schema';

export async function GET(request: NextRequest) {
  const params = parseSalaryQueryParams(request.nextUrl.searchParams);
  const result = await getSalaryEntries(params);
  return NextResponse.json(result);
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);

  if (!body) {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  const result = salarySubmissionSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json(
      { error: 'Validation failed', fieldErrors: result.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  // TODO: rate limit by ipHash (e.g. Upstash Redis or in-memory token bucket)
  // before creating the entry — cap submissions per IP per hour.
  const entry = await createSalaryEntry(result.data);
  return NextResponse.json({ data: entry }, { status: 201 });
}
