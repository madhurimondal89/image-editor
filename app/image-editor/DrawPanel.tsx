
'use client';
import React from 'react';

interface DrawPanelProps {
  drawMode: string;
  drawColor: string;
  drawSize: number;
  onDrawModeChange: (mode: string) => void;
  onDrawColorChange: (color: string) => void;
  onDrawSizeChange: (size: number) => void;
  onUndoDraw: () => void;
  onClearDraw: () => void;
  drawHistoryLength: number;
}

const COLORS = [
  '#000000',
  '#ffffff',
  '#ef4444',
  '#f97316',
  '#eab308',
  '#22c55e',
  '#3b82f6',
  '#8b5cf6',
  '#ec4899',
  '#06b6d4',
];

export default function DrawPanel({
  drawMode,
  drawColor,
  drawSize,
  onDrawModeChange,
  onDrawColorChange,
  onDrawSizeChange,
  onUndoDraw,
  onClearDraw,
  drawHistoryLength,
}: DrawPanelProps) {
  // Defensive: ensure callbacks exist
  const safeOnDrawModeChange = (mode: string) => {
    if (typeof onDrawModeChange === 'function') {
      onDrawModeChange(mode);
    }
  };
  const safeOnDrawColorChange = (color: string) => {
    if (typeof onDrawColorChange === 'function') {
      onDrawColorChange(color);
    }
  };
  const safeOnDrawSizeChange = (size: number) => {
    if (typeof onDrawSizeChange === 'function') {
      onDrawSizeChange(size);
    }
  };
  const safeOnUndoDraw = () => {
    if (typeof onUndoDraw === 'function') {
      onUndoDraw();
    }
  };
  const safeOnClearDraw = () => {
    if (typeof onClearDraw === 'function') {
      onClearDraw();
    }
  };

  return (
    <div className="space-y-4">
      {/* Mode selection */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => safeOnDrawModeChange(drawMode === 'draw' ? 'none' : 'draw')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg border transition-all cursor-pointer text-sm ${
            drawMode === 'draw'
              ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
              : 'border-gray-200 hover:border-emerald-300 text-gray-700'
          }`}
        >
          <div className="w-4 h-4 flex items-center justify-center">
            <i className="ri-pencil-line"></i>
          </div>
          Brush
        </button>

        <button
          type="button"
          onClick={() => safeOnDrawModeChange(drawMode === 'eraser' ? 'none' : 'eraser')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg border transition-all cursor-pointer text-sm ${
            drawMode === 'eraser'
              ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
              : 'border-gray-200 hover:border-emerald-300 text-gray-700'
          }`}
        >
          <div className="w-4 h-4 flex items-center justify-center">
            <i className="ri-eraser-line"></i>
          </div>
          Eraser
        </button>
      </div>

      {/* Color palette */}
      <div>
        <label className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2 block">
          Color
        </label>
        <div className="flex flex-wrap gap-2">
          {COLORS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => safeOnDrawColorChange(c)}
              className={`w-7 h-7 rounded-full border-2 transition-all cursor-pointer ${
                drawColor === c ? 'border-emerald-500 scale-110' : 'border-gray-300'
              }`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      </div>

      {/* Brush size */}
      <div>
        <div className="flex justify-between items-center mb-1">
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
            Brush Size
          </label>
          <span className="text-xs font-semibold text-emerald-600">{drawSize}px</span>
        </div>
        <input
          type="range"
          min={1}
          max={50}
          value={drawSize}
          onChange={(e) => safeOnDrawSizeChange(parseInt(e.target.value, 10))}
          className="w-full h-1.5 bg-gray-200 rounded-full appearance-none cursor-pointer accent-emerald-500"
        />
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={safeOnUndoDraw}
          disabled={drawHistoryLength === 0}
          className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg border border-gray-200 hover:border-emerald-300 transition-all cursor-pointer text-sm text-gray-700 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <div className="w-4 h-4 flex items-center justify-center">
            <i className="ri-arrow-go-back-line"></i>
          </div>
          Undo
        </button>

        <button
          type="button"
          onClick={safeOnClearDraw}
          disabled={drawHistoryLength === 0}
          className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg border border-gray-200 hover:border-red-300 hover:bg-red-50 transition-all cursor-pointer text-sm text-gray-700 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <div className="w-4 h-4 flex items-center justify-center">
            <i className="ri-delete-bin-line"></i>
          </div>
          Clear All
        </button>
      </div>
    </div>
  );
}
