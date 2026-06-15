import Link from 'next/link';
import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';

import { cn } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/button';

interface SalaryPaginationProps {
  page: number;
  pageSize: number;
  total: number;
  searchParams: Record<string, string | string[] | undefined>;
}

function buildHref(searchParams: Record<string, string | string[] | undefined>, page: number) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(searchParams)) {
    if (key === 'page') continue;
    if (typeof value === 'string' && value) params.set(key, value);
  }
  if (page > 1) params.set('page', String(page));
  const query = params.toString();
  return query ? `/browse?${query}` : '/browse';
}

function getPageItems(current: number, total: number): (number | 'ellipsis')[] {
  const pages = new Set<number>([1, total]);
  for (let i = current - 1; i <= current + 1; i++) {
    if (i >= 1 && i <= total) pages.add(i);
  }
  const sorted = Array.from(pages).sort((a, b) => a - b);

  const items: (number | 'ellipsis')[] = [];
  let previous = 0;
  for (const p of sorted) {
    if (previous && p - previous > 1) items.push('ellipsis');
    items.push(p);
    previous = p;
  }
  return items;
}

export function SalaryPagination({ page, pageSize, total, searchParams }: SalaryPaginationProps) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  if (totalPages <= 1) return null;

  const items = getPageItems(page, totalPages);

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-1">
      <Link
        href={buildHref(searchParams, Math.max(1, page - 1))}
        aria-disabled={page === 1}
        className={cn(
          buttonVariants({ variant: 'outline', size: 'icon' }),
          page === 1 && 'pointer-events-none opacity-50'
        )}
      >
        <ChevronLeft />
        <span className="sr-only">Previous page</span>
      </Link>

      {items.map((item, index) =>
        item === 'ellipsis' ? (
          <span
            key={`ellipsis-${index}`}
            className="flex size-9 items-center justify-center text-muted-foreground"
          >
            <MoreHorizontal className="size-4" />
          </span>
        ) : (
          <Link
            key={item}
            href={buildHref(searchParams, item)}
            className={cn(buttonVariants({ variant: item === page ? 'outline' : 'ghost', size: 'icon' }))}
            aria-current={item === page ? 'page' : undefined}
          >
            {item}
          </Link>
        )
      )}

      <Link
        href={buildHref(searchParams, Math.min(totalPages, page + 1))}
        aria-disabled={page === totalPages}
        className={cn(
          buttonVariants({ variant: 'outline', size: 'icon' }),
          page === totalPages && 'pointer-events-none opacity-50'
        )}
      >
        <ChevronRight />
        <span className="sr-only">Next page</span>
      </Link>
    </nav>
  );
}
