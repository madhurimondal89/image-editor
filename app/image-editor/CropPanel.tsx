
'use client';

interface CropPanelProps {
  drawMode: string;
  crop: { x: number; y: number; w: number; h: number } | null;
  onDrawModeChange: (mode: string) => void;
  onApplyCrop: () => void;
  onCancelCrop: () => void;
}

/**
 * CropPanel – UI for selecting and applying a crop region.
 *
 * The component is deliberately lightweight and defensive:
 *  - All callbacks are optional‑guarded so a missing prop won’t crash the UI.
 *  - Numeric values are safely rounded before rendering.
 *  - Unexpected `drawMode` values fall back to the “inactive” styling.
 */
export default function CropPanel({
  drawMode,
  crop,
  onDrawModeChange,
  onApplyCrop,
  onCancelCrop,
}: CropPanelProps) {
  // Defensive wrappers – they prevent runtime errors if a parent forgets to pass a callback.
  const handleModeToggle = () => {
    if (typeof onDrawModeChange === 'function') {
      onDrawModeChange(drawMode === 'crop' ? 'none' : 'crop');
    }
  };

  const handleApply = () => {
    if (typeof onApplyCrop === 'function') {
      onApplyCrop();
    }
  };

  const handleCancel = () => {
    if (typeof onCancelCrop === 'function') {
      onCancelCrop();
    }
  };

  const isCropping = drawMode === 'crop';

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-500">
        Click and drag on the image to select the area you want to keep.
      </p>

      <button
        type="button"
        onClick={handleModeToggle}
        className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-lg border transition-all cursor-pointer text-sm ${
          isCropping
            ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
            : 'border-gray-200 hover:border-emerald-300 text-gray-700'
        }`}
      >
        <div className="w-4 h-4 flex items-center justify-center">
          <i className="ri-crop-line" />
        </div>
        {isCropping ? 'Drawing Crop Area...' : 'Start Cropping'}
      </button>

      {crop && (
        <div className="space-y-2">
          <div className="bg-gray-50 rounded-lg p-3 text-xs text-gray-500 space-y-1">
            <div className="flex justify-between">
              <span>Width:</span>
              <span className="font-semibold text-gray-700">{Math.round(crop.w)}px</span>
            </div>
            <div className="flex justify-between">
              <span>Height:</span>
              <span className="font-semibold text-gray-700">{Math.round(crop.h)}px</span>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleApply}
              className="flex-1 bg-emerald-500 text-white py-2 rounded-lg hover:bg-emerald-600 transition-colors cursor-pointer text-sm whitespace-nowrap"
            >
              Apply Crop
            </button>

            <button
              type="button"
              onClick={handleCancel}
              className="flex-1 border border-gray-200 py-2 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer text-sm text-gray-700 whitespace-nowrap"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
