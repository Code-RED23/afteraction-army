'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { LayoutGrid, List } from 'lucide-react';

import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';

export function ViewToggle() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const view = searchParams.get('view') === 'grid' ? 'grid' : 'table';

  function handleChange(value: string) {
    if (!value) return;
    const params = new URLSearchParams(searchParams.toString());
    params.set('view', value);
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <ToggleGroup type="single" variant="outline" value={view} onValueChange={handleChange}>
      <ToggleGroupItem value="table" aria-label="Table view">
        <List />
      </ToggleGroupItem>
      <ToggleGroupItem value="grid" aria-label="Grid view">
        <LayoutGrid />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
