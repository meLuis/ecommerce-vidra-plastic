'use client';

import { Slider } from '@/components/ui/slider';
import { CURRENCY, PRICE_RANGE_MAX, PRICE_RANGE_MIN } from '@/lib/constants';

interface PriceRangeSliderProps {
  value: [number, number];
  onChange: (value: [number, number]) => void;
}

export function PriceRangeSlider({ value, onChange }: PriceRangeSliderProps) {
  return (
    <div className="space-y-4">
      <Slider
        min={PRICE_RANGE_MIN}
        max={PRICE_RANGE_MAX}
        step={1}
        value={value}
        onValueChange={(v) => onChange(v as [number, number])}
        className="w-full"
      />
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>{CURRENCY} {value[0]}.00</span>
        <span>{CURRENCY} {value[1]}.00</span>
      </div>
    </div>
  );
}
