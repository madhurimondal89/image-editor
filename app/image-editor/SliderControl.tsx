
'use client';

import React from 'react';

interface SliderControlProps {
  label: string;
  value: number;
  min: number;
  max: number;
  unit?: string;
  onChange: (val: number) => void;
}

/**
 * SliderControl – a simple reusable range input component.
 *
 * - Guarantees that the value passed to `onChange` is a finite number.
 * - Gracefully ignores non‑numeric input (should never happen with a range
 *   element but protects against unexpected DOM manipulation).
 * - Provides a default empty string for the optional `unit` prop.
 */
export default function SliderControl({
  label,
  value,
  min,
  max,
  unit = '',
  onChange,
}: SliderControlProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const parsed = Number(e.target.value);
    // Defensive check – only propagate valid numbers.
    if (Number.isFinite(parsed)) {
      onChange(parsed);
    } else {
      console.warn(
        `SliderControl: received an invalid value "${e.target.value}" from the range input.`
      );
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
          {label}
        </label>
        <span className="text-xs font-semibold text-emerald-600">
          {value}
          {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={handleChange}
        className="w-full h-1.5 bg-gray-200 rounded-full appearance-none cursor-pointer accent-emerald-500"
      />
    </div>
  );
}
