'use client';

import * as React from 'react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

interface CurrencyInputProps
  extends Omit<React.ComponentProps<'input'>, 'value' | 'onChange' | 'type'> {
  value?: number;
  onChange: (value: number | undefined) => void;
}

function formatNumber(value: number | undefined): string {
  if (value === undefined || Number.isNaN(value)) return '';
  return value.toLocaleString('en-US');
}

export function CurrencyInput({ value, onChange, className, ...props }: CurrencyInputProps) {
  const [displayValue, setDisplayValue] = React.useState(formatNumber(value));
  const [prevValue, setPrevValue] = React.useState(value);

  if (value !== prevValue) {
    setPrevValue(value);
    setDisplayValue(formatNumber(value));
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const digits = event.target.value.replace(/[^0-9]/g, '');
    if (digits === '') {
      setDisplayValue('');
      onChange(undefined);
      return;
    }
    const numeric = Number(digits);
    setDisplayValue(numeric.toLocaleString('en-US'));
    onChange(numeric);
  }

  return (
    <div className="relative">
      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
        $
      </span>
      <Input
        inputMode="numeric"
        className={cn('pl-7', className)}
        value={displayValue}
        onChange={handleChange}
        {...props}
      />
    </div>
  );
}
