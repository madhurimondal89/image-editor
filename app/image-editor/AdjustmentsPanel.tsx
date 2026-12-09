
'use client';

import SliderControl from './SliderControl';

interface AdjustmentsPanelProps {
  filters: {
    brightness: number;
    contrast: number;
    saturation: number;
    hue: number;
    blur: number;
    grayscale: number;
    sepia: number;
    invert: number;
    opacity: number;
    sharpen: number;
    temperature: number;
    vignette: number;
  };
  onFilterChange: (key: string, value: number) => void;
}

/**
 * AdjustmentsPanel renders a list of SliderControl components for image filter adjustments.
 * It validates the incoming props and guards against undefined filter values.
 */
export default function AdjustmentsPanel({
  filters,
  onFilterChange,
}: AdjustmentsPanelProps) {
  // Defensive check – if filters are missing or malformed, render nothing
  if (!filters || typeof filters !== 'object') {
    console.error('AdjustmentsPanel: invalid filters prop');
    return null;
  }

  const handleChange = (key: keyof typeof filters) => (value: number) => {
    // Clamp value within expected range to avoid invalid CSS values
    const clamped = Math.max(0, Math.min(value, 1000));
    onFilterChange(key, clamped);
  };

  return (
    <div className="space-y-3">
      <SliderControl
        label="Brightness"
        value={filters.brightness}
        min={0}
        max={200}
        unit="%"
        onChange={handleChange('brightness')}
      />
      <SliderControl
        label="Contrast"
        value={filters.contrast}
        min={0}
        max={200}
        unit="%"
        onChange={handleChange('contrast')}
      />
      <SliderControl
        label="Saturation"
        value={filters.saturation}
        min={0}
        max={200}
        unit="%"
        onChange={handleChange('saturation')}
      />
      <SliderControl
        label="Hue Rotate"
        value={filters.hue}
        min={0}
        max={360}
        unit="°"
        onChange={handleChange('hue')}
      />
      <SliderControl
        label="Temperature"
        value={filters.temperature}
        min={-100}
        max={100}
        onChange={handleChange('temperature')}
      />
      <SliderControl
        label="Opacity"
        value={filters.opacity}
        min={0}
        max={100}
        unit="%"
        onChange={handleChange('opacity')}
      />
      <SliderControl
        label="Blur"
        value={filters.blur}
        min={0}
        max={20}
        unit="px"
        onChange={handleChange('blur')}
      />
      <SliderControl
        label="Sharpen"
        value={filters.sharpen}
        min={0}
        max={100}
        unit="%"
        onChange={handleChange('sharpen')}
      />
      <SliderControl
        label="Vignette"
        value={filters.vignette}
        min={0}
        max={100}
        unit="%"
        onChange={handleChange('vignette')}
      />
      <SliderControl
        label="Grayscale"
        value={filters.grayscale}
        min={0}
        max={100}
        unit="%"
        onChange={handleChange('grayscale')}
      />
      <SliderControl
        label="Sepia"
        value={filters.sepia}
        min={0}
        max={100}
        unit="%"
        onChange={handleChange('sepia')}
      />
      <SliderControl
        label="Invert"
        value={filters.invert}
        min={0}
        max={100}
        unit="%"
        onChange={handleChange('invert')}
      />
    </div>
  );
}
