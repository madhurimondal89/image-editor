
'use client';
import React from 'react';

type TextOverlay = {
  text: string;
  x: number;
  y: number;
  size: number;
  color: string;
  font: string;
};

interface TextOverlayPanelProps {
  textOverlay: TextOverlay;
  onTextChange: (overlay: TextOverlay) => void;
  onClearText: () => void;
}

const FONTS = [
  'Arial',
  'Georgia',
  'Courier New',
  'Times New Roman',
  'Verdana',
  'Impact',
  'Comic Sans MS',
  'Trebuchet MS',
];
const TEXT_COLORS = [
  '#000000',
  '#ffffff',
  '#ef4444',
  '#f97316',
  '#eab308',
  '#22c55e',
  '#3b82f6',
  '#8b5cf6',
  '#ec4899',
];

export default function TextOverlayPanel({
  textOverlay,
  onTextChange,
  onClearText,
}: TextOverlayPanelProps) {
  // Generic update helper that preserves the correct type of the property being updated.
  const update = <K extends keyof TextOverlay>(key: K, value: TextOverlay[K]) => {
    // Guard against undefined / NaN values that could break the overlay state.
    if (typeof value === 'number' && isNaN(value)) {
      return;
    }
    onTextChange({ ...textOverlay, [key]: value } as TextOverlay);
  };

  return (
    <div className="space-y-4">
      {/* Text input */}
      <div>
        <label className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1 block">
          Text
        </label>
        <textarea
          value={textOverlay.text}
          onChange={(e) => update('text', e.target.value)}
          placeholder="Type your text here..."
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-emerald-400 resize-none"
          rows={2}
          maxLength={500}
        />
      </div>

      {/* Font selector */}
      <div>
        <label className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1 block">
          Font
        </label>
        <div className="grid grid-cols-2 gap-1.5">
          {FONTS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => update('font', f)}
              className={`text-xs py-1.5 px-2 rounded border transition-all cursor-pointer truncate ${
                textOverlay.font === f
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                  : 'border-gray-200 hover:border-emerald-300 text-gray-600'
              }`}
              style={{ fontFamily: f }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Font size slider */}
      <div>
        <div className="flex justify-between items-center mb-1">
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
            Font Size
          </label>
          <span className="text-xs font-semibold text-emerald-600">
            {textOverlay.size}px
          </span>
        </div>
        <input
          type="range"
          min={12}
          max={200}
          value={textOverlay.size}
          onChange={(e) => update('size', parseInt(e.target.value, 10))}
          className="w-full h-1.5 bg-gray-200 rounded-full appearance-none cursor-pointer accent-emerald-500"
        />
      </div>

      {/* Color picker */}
      <div>
        <label className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2 block">
          Color
        </label>
        <div className="flex flex-wrap gap-2">
          {TEXT_COLORS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => update('color', c)}
              className={`w-7 h-7 rounded-full border-2 transition-all cursor-pointer ${
                textOverlay.color === c ? 'border-emerald-500 scale-110' : 'border-gray-300'
              }`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      </div>

      {/* Position inputs */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1 block">
            X Position
          </label>
          <input
            type="number"
            value={textOverlay.x}
            onChange={(e) => update('x', parseInt(e.target.value, 10) || 0)}
            className="w-full border border-gray-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-emerald-400"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1 block">
            Y Position
          </label>
          <input
            type="number"
            value={textOverlay.y}
            onChange={(e) => update('y', parseInt(e.target.value, 10) || 0)}
            className="w-full border border-gray-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-emerald-400"
          />
        </div>
      </div>

      {/* Remove text button */}
      <button
        type="button"
        onClick={onClearText}
        className="w-full flex items-center justify-center gap-1.5 py-2 rounded-lg border border-gray-200 hover:border-red-300 hover:bg-red-50 transition-all cursor-pointer text-sm text-gray-700"
      >
        <div className="w-4 h-4 flex items-center justify-center">
          <i className="ri-close-line"></i>
        </div>
        Remove Text
      </button>
    </div>
  );
}
