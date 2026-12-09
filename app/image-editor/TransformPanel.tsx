
'use client';
import React from 'react';

interface TransformPanelProps {
  rotation: number;
  flipH: boolean;
  flipV: boolean;
  onRotationChange: (val: number) => void;
  onFlipH: () => void;
  onFlipV: () => void;
  onRotateLeft: () => void;
  onRotateRight: () => void;
}

/**
 * TransformPanel – UI for rotating and flipping an element.
 *
 * The component is deliberately kept pure; all state handling is delegated to the
 * parent via the callbacks. A small amount of defensive code is added to guard
 * against malformed input from the range element.
 */
export default function TransformPanel({
  rotation,
  flipH,
  flipV,
  onRotationChange,
  onFlipH,
  onFlipV,
  onRotateLeft,
  onRotateRight,
}: TransformPanelProps) {
  /** Safely parse the range input; fall back to the current rotation if NaN. */
  const handleRotationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const parsed = parseInt(e.target.value, 10);
    if (!Number.isNaN(parsed)) {
      onRotationChange(parsed);
    } else {
      // Optionally you could log a warning in development mode.
      console.warn('TransformPanel: received invalid rotation value', e.target.value);
      onRotationChange(rotation);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <div className="flex justify-between items-center mb-1">
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
            Rotation
          </label>
          <span className="text-xs font-semibold text-emerald-600">{rotation}°</span>
        </div>
        <input
          type="range"
          min={0}
          max={360}
          value={rotation}
          onChange={handleRotationChange}
          className="w-full h-1.5 bg-gray-200 rounded-full appearance-none cursor-pointer accent-emerald-500"
        />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={onRotateLeft}
          className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg border border-gray-200 hover:border-emerald-400 hover:bg-emerald-50 transition-all cursor-pointer text-sm text-gray-700"
        >
          <div className="w-4 h-4 flex items-center justify-center">
            <i className="ri-anticlockwise-line"></i>
          </div>
          90° Left
        </button>

        <button
          onClick={onRotateRight}
          className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg border border-gray-200 hover:border-emerald-400 hover:bg-emerald-50 transition-all cursor-pointer text-sm text-gray-700"
        >
          <div className="w-4 h-4 flex items-center justify-center">
            <i className="ri-clockwise-line"></i>
          </div>
          90° Right
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={onFlipH}
          className={`flex items-center justify-center gap-1.5 py-2.5 rounded-lg border transition-all cursor-pointer text-sm ${
            flipH
              ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
              : 'border-gray-200 hover:border-emerald-300 text-gray-700'
          }`}
        >
          <div className="w-4 h-4 flex items-center justify-center">
            <i className="ri-arrow-left-right-line"></i>
          </div>
          Flip H
        </button>

        <button
          onClick={onFlipV}
          className={`flex items-center justify-center gap-1.5 py-2.5 rounded-lg border transition-all cursor-pointer text-sm ${
            flipV
              ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
              : 'border-gray-200 hover:border-emerald-300 text-gray-700'
          }`}
        >
          <div className="w-4 h-4 flex items-center justify-center">
            <i className="ri-arrow-up-down-line"></i>
          </div>
          Flip V
        </button>
      </div>
    </div>
  );
}
