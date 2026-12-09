
'use client';

import React from 'react';

interface Frame {
  type: string;
  color: string;
  size: number;
  radius: number;
}

interface FramePanelProps {
  frame: Frame;
  onFrameChange: (frame: Frame) => void;
}

/**
 * Helper to safely update a frame property.
 * It validates the key/value before delegating to the parent callback.
 */
const useFrameUpdater = (
  frame: Frame,
  onFrameChange: (frame: Frame) => void
) => {
  return (key: keyof Frame, value: Frame[keyof Frame]) => {
    // Basic runtime validation – prevents accidental NaN or undefined values
    if (key === 'size' || key === 'radius') {
      const num = Number(value);
      if (Number.isNaN(num) || num < 0) {
        console.warn(`Invalid numeric value for "${key}":`, value);
        return;
      }
      value = num as Frame[keyof Frame];
    }
    onFrameChange({ ...frame, [key]: value });
  };
};

const FRAME_TYPES = [
  { id: 'none', label: 'None', icon: 'ri-close-line' },
  { id: 'solid', label: 'Solid', icon: 'ri-checkbox-blank-line' },
  { id: 'double', label: 'Double', icon: 'ri-layout-line' },
  { id: 'shadow', label: 'Shadow', icon: 'ri-shadow-line' },
] as const;

const FRAME_COLORS = [
  '#000000',
  '#ffffff',
  '#ef4444',
  '#f97316',
  '#eab308',
  '#22c55e',
  '#3b82f6',
  '#8b5cf6',
  '#ec4899',
  '#6b7280',
] as const;

export default function FramePanel({ frame, onFrameChange }: FramePanelProps) {
  const update = useFrameUpdater(frame, onFrameChange);

  return (
    <div className="space-y-4">
      {/* Frame style selector */}
      <div>
        <label className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2 block">
          Frame Style
        </label>
        <div className="grid grid-cols-2 gap-2">
          {FRAME_TYPES.map((ft) => (
            <button
              key={ft.id}
              type="button"
              onClick={() => update('type', ft.id)}
              className={`flex items-center justify-center gap-1.5 py-2.5 rounded-lg border transition-all cursor-pointer text-sm ${
                frame.type === ft.id
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                  : 'border-gray-200 hover:border-emerald-300 text-gray-600'
              }`}
            >
              <div className="w-4 h-4 flex items-center justify-center">
                <i className={ft.icon} />
              </div>
              {ft.label}
            </button>
          ))}
        </div>
      </div>

      {/* Conditional controls – shown only when a frame is active */}
      {frame.type !== 'none' && (
        <>
          {/* Color picker */}
          <div>
            <label className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2 block">
              Color
            </label>
            <div className="flex flex-wrap gap-2">
              {FRAME_COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => update('color', c)}
                  className={`w-7 h-7 rounded-full border-2 transition-all cursor-pointer ${
                    frame.color === c ? 'border-emerald-500 scale-110' : 'border-gray-300'
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          {/* Border size slider */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                Border Size
              </label>
              <span className="text-xs font-semibold text-emerald-600">{frame.size}px</span>
            </div>
            <input
              type="range"
              min={1}
              max={50}
              value={frame.size}
              onChange={(e) => update('size', parseInt(e.target.value, 10))}
              className="w-full h-1.5 bg-gray-200 rounded-full appearance-none cursor-pointer accent-emerald-500"
            />
          </div>

          {/* Corner radius slider */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                Corner Radius
              </label>
              <span className="text-xs font-semibold text-emerald-600">{frame.radius}px</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={frame.radius}
              onChange={(e) => update('radius', parseInt(e.target.value, 10))}
              className="w-full h-1.5 bg-gray-200 rounded-full appearance-none cursor-pointer accent-emerald-500"
            />
          </div>
        </>
      )}
    </div>
  );
}
