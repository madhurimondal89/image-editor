
'use client';

const PRESETS = [
  { name: 'Original', icon: 'ri-refresh-line', filters: { brightness: 100, contrast: 100, saturation: 100, hue: 0, blur: 0, grayscale: 0, sepia: 0, invert: 0, opacity: 100, sharpen: 0, temperature: 0, vignette: 0 } },
  { name: 'Vivid', icon: 'ri-sun-line', filters: { brightness: 110, contrast: 120, saturation: 150, hue: 0, blur: 0, grayscale: 0, sepia: 0, invert: 0, opacity: 100, sharpen: 30, temperature: 10, vignette: 0 } },
  { name: 'Warm', icon: 'ri-fire-line', filters: { brightness: 105, contrast: 105, saturation: 110, hue: 0, blur: 0, grayscale: 0, sepia: 20, invert: 0, opacity: 100, sharpen: 0, temperature: 50, vignette: 20 } },
  { name: 'Cool', icon: 'ri-snowflake-line', filters: { brightness: 105, contrast: 110, saturation: 90, hue: 200, blur: 0, grayscale: 0, sepia: 0, invert: 0, opacity: 100, sharpen: 0, temperature: -40, vignette: 0 } },
  { name: 'B&W', icon: 'ri-contrast-2-line', filters: { brightness: 110, contrast: 130, saturation: 0, hue: 0, blur: 0, grayscale: 100, sepia: 0, invert: 0, opacity: 100, sharpen: 20, temperature: 0, vignette: 30 } },
  { name: 'Vintage', icon: 'ri-ancient-gate-line', filters: { brightness: 95, contrast: 90, saturation: 70, hue: 0, blur: 0, grayscale: 0, sepia: 40, invert: 0, opacity: 100, sharpen: 0, temperature: 20, vignette: 50 } },
  { name: 'Dramatic', icon: 'ri-flashlight-line', filters: { brightness: 90, contrast: 150, saturation: 80, hue: 0, blur: 0, grayscale: 0, sepia: 0, invert: 0, opacity: 100, sharpen: 50, temperature: 0, vignette: 60 } },
  { name: 'Fade', icon: 'ri-ghost-line', filters: { brightness: 120, contrast: 80, saturation: 60, hue: 0, blur: 0, grayscale: 0, sepia: 10, invert: 0, opacity: 90, sharpen: 0, temperature: 0, vignette: 0 } },
  { name: 'Cinematic', icon: 'ri-film-line', filters: { brightness: 95, contrast: 120, saturation: 85, hue: 0, blur: 0, grayscale: 0, sepia: 10, invert: 0, opacity: 100, sharpen: 20, temperature: -15, vignette: 45 } },
  { name: 'Dreamy', icon: 'ri-cloud-line', filters: { brightness: 115, contrast: 85, saturation: 120, hue: 0, blur: 1, grayscale: 0, sepia: 5, invert: 0, opacity: 95, sharpen: 0, temperature: 15, vignette: 20 } },
  { name: 'Noir', icon: 'ri-moon-line', filters: { brightness: 100, contrast: 160, saturation: 0, hue: 0, blur: 0, grayscale: 100, sepia: 0, invert: 0, opacity: 100, sharpen: 40, temperature: 0, vignette: 70 } },
  { name: 'Pop Art', icon: 'ri-palette-line', filters: { brightness: 110, contrast: 140, saturation: 180, hue: 0, blur: 0, grayscale: 0, sepia: 0, invert: 0, opacity: 100, sharpen: 60, temperature: 0, vignette: 0 } },
];

interface FilterPresetsPanelProps {
  onApplyPreset: (filters: typeof PRESETS[0]['filters']) => void;
  activePreset: string;
}

export default function FilterPresetsPanel({ onApplyPreset, activePreset }: FilterPresetsPanelProps) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {PRESETS.map((preset) => (
        <button
          key={preset.name}
          onClick={() => onApplyPreset(preset.filters)}
          className={`flex flex-col items-center p-3 rounded-lg border transition-all cursor-pointer ${
            activePreset === preset.name
              ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
              : 'border-gray-200 hover:border-emerald-300 hover:bg-gray-50 text-gray-600'
          }`}
        >
          <div className="w-6 h-6 flex items-center justify-center mb-1">
            <i className={`${preset.icon} text-lg`}></i>
          </div>
          <span className="text-[10px] font-medium whitespace-nowrap">{preset.name}</span>
        </button>
      ))}
    </div>
  );
}

export { PRESETS };
