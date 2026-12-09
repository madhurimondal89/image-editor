
'use client';

import { useState, useRef, useCallback, useMemo } from 'react';
import Link from 'next/link';
import EditorCanvas from './EditorCanvas';
import AdjustmentsPanel from './AdjustmentsPanel';
import FilterPresetsPanel, { PRESETS } from './FilterPresetsPanel';
import TransformPanel from './TransformPanel';
import DrawPanel from './DrawPanel';
import TextOverlayPanel from './TextOverlayPanel';
import CropPanel from './CropPanel';
import FramePanel from './FramePanel';

const TABS = [
  { id: 'adjust', label: 'Adjust', icon: 'ri-equalizer-line' },
  { id: 'presets', label: 'Presets', icon: 'ri-magic-line' },
  { id: 'transform', label: 'Transform', icon: 'ri-clockwise-2-line' },
  { id: 'draw', label: 'Draw', icon: 'ri-pencil-line' },
  { id: 'text', label: 'Text', icon: 'ri-font-size-2' },
  { id: 'crop', label: 'Crop', icon: 'ri-crop-line' },
  { id: 'frame', label: 'Frame', icon: 'ri-layout-4-line' },
];

const DEFAULT_FILTERS = {
  brightness: 100,
  contrast: 100,
  saturation: 100,
  hue: 0,
  blur: 0,
  grayscale: 0,
  sepia: 0,
  invert: 0,
  opacity: 100,
  sharpen: 0,
  temperature: 0,
  vignette: 0,
};

export default function ImageEditorTool() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState('');
  const [activeTab, setActiveTab] = useState('adjust');
  const [filters, setFilters] = useState({ ...DEFAULT_FILTERS });
  const [rotation, setRotation] = useState(0);
  const [flipH, setFlipH] = useState(false);
  const [flipV, setFlipV] = useState(false);
  const [drawMode, setDrawMode] = useState('none');
  const [drawColor, setDrawColor] = useState('#ef4444');
  const [drawSize, setDrawSize] = useState(5);
  const [drawHistory, setDrawHistory] = useState<
    Array<{
      points: Array<{ x: number; y: number }>;
      color: string;
      size: number;
      tool: string;
    }>
  >([]);
  const [textOverlay, setTextOverlay] = useState<{
    text: string;
    x: number;
    y: number;
    size: number;
    color: string;
    font: string;
  } | null>(null);
  const [crop, setCrop] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const [frame, setFrame] = useState({ type: 'none', color: '#000000', size: 10, radius: 0 });
  const [activePreset, setActivePreset] = useState('Original');
  const [showSuccess, setShowSuccess] = useState(false);
  const [exportFormat, setExportFormat] = useState('png');
  const [isDragOver, setIsDragOver] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const loadFile = useCallback((file: File) => {
    setSelectedImage(file);
    setImageUrl(URL.createObjectURL(file));
    resetAll();
  }, []);

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        loadFile(file);
      }
    },
    [loadFile]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragOver(false);
      const file = e.dataTransfer.files?.[0];
      if (file && file.type.startsWith('image/')) {
        loadFile(file);
      }
    },
    [loadFile]
  );

  const resetAll = () => {
    setFilters({ ...DEFAULT_FILTERS });
    setRotation(0);
    setFlipH(false);
    setFlipV(false);
    setDrawMode('none');
    setDrawHistory([]);
    setTextOverlay(null);
    setCrop(null);
    setFrame({ type: 'none', color: '#000000', size: 10, radius: 0 });
    setActivePreset('Original');
  };

  const handleFilterChange = (key: string, value: number) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setActivePreset('');
  };

  const handleApplyPreset = (presetFilters: typeof DEFAULT_FILTERS) => {
    setFilters(presetFilters);
    const found = PRESETS.find((p) => JSON.stringify(p.filters) === JSON.stringify(presetFilters));
    setActivePreset(found?.name || '');
  };

  const handleApplyCrop = () => {
    if (!crop || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = crop.w;
    tempCanvas.height = crop.h;
    const tempCtx = tempCanvas.getContext('2d');
    if (!tempCtx) return;

    tempCtx.drawImage(canvas, crop.x, crop.y, crop.w, crop.h, 0, 0, crop.w, crop.h);

    tempCanvas.toBlob((blob) => {
      if (blob) {
        const url = URL.createObjectURL(blob);
        setImageUrl(url);
        setCrop(null);
        setDrawMode('none');
        setFilters({ ...DEFAULT_FILTERS });
        setRotation(0);
        setFlipH(false);
        setFlipV(false);
        setDrawHistory([]);
      }
    }, 'image/png');
  };

  const downloadImage = () => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;

    let finalCanvas = canvas;
    if (frame.type !== 'none') {
      finalCanvas = document.createElement('canvas');
      const pad = frame.size;
      finalCanvas.width = canvas.width + pad * 2;
      finalCanvas.height = canvas.height + pad * 2;
      const fCtx = finalCanvas.getContext('2d');
      if (!fCtx) return;

      if (frame.type === 'shadow') {
        fCtx.shadowColor = frame.color;
        fCtx.shadowBlur = frame.size;
        fCtx.shadowOffsetX = 0;
        fCtx.shadowOffsetY = 0;
      }

      if (frame.type === 'solid' || frame.type === 'double') {
        fCtx.fillStyle = frame.color;
        if (frame.radius > 0) {
          roundRect(fCtx, 0, 0, finalCanvas.width, finalCanvas.height, frame.radius);
          fCtx.fill();
        } else {
          fCtx.fillRect(0, 0, finalCanvas.width, finalCanvas.height);
        }
      }

      if (frame.type === 'double') {
        const innerPad = Math.max(2, frame.size * 0.3);
        fCtx.fillStyle = '#ffffff';
        fCtx.fillRect(pad - innerPad, pad - innerPad, canvas.width + innerPad * 2, canvas.height + innerPad * 2);
      }

      fCtx.drawImage(canvas, pad, pad);
    }

    const mimeType =
      exportFormat === 'jpg' ? 'image/jpeg' : exportFormat === 'webp' ? 'image/webp' : 'image/png';
    const quality = exportFormat === 'png' ? undefined : 0.92;

    finalCanvas.toBlob(
      (blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          const ext =
            exportFormat === 'jpg' ? 'jpg' : exportFormat === 'webp' ? 'webp' : 'png';
          a.download = `edited_${selectedImage?.name?.replace(/\.[^.]+$/, '') || 'image'}.${ext}`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
          setShowSuccess(true);
          setTimeout(() => setShowSuccess(false), 2500);
        }
      },
      mimeType,
      quality
    );
  };

  const transform = useMemo(() => ({ rotation, flipH, flipV }), [rotation, flipH, flipV]);

  const imageInfo = useMemo(() => {
    if (!selectedImage) return null;
    return {
      name: selectedImage.name,
      size: (selectedImage.size / 1024).toFixed(1) + ' KB',
      type: selectedImage.type,
    };
  }, [selectedImage]);

  return (
    <div className="dose-page">
      <header className="site-header">
        <div className="header-content">
          <a href="/" className="logo">
            <img src="/logo.png" alt="ImageCompress Logo" />
          </a>
          <nav className="main-nav" aria-label="Main Navigation">
            <Link href="/guide">Guide</Link>
            <a href="https://www.imagecompress.in/" target="_blank" rel="noopener noreferrer">
              Home
            </a>
            <a href="https://image-compressor.imagecompress.in/" target="_blank" rel="noopener noreferrer">
              Image Compressor
            </a>
            <a href="https://image-to-pdf.imagecompress.in/" target="_blank" rel="noopener noreferrer">
              Image to PDF
            </a>
            <a href="https://convert-to-jpg.imagecompress.in/" target="_blank" rel="noopener noreferrer">
              Convert to JPG
            </a>
            <a href="https://convert-from-jpg.imagecompress.in/" target="_blank" rel="noopener noreferrer">
              Convert from JPG
            </a>
          </nav>
        </div>
      </header>

      <main className="dose-main">
        {!selectedImage ? (
          <div className="max-w-[800px] mx-auto">
            <div className="dose-card text-center">
              <div className="mb-7">
                <h1 className="text-[clamp(1.75rem,3.2vw,2.35rem)] font-bold text-[var(--color-ink)] mb-2">
                  Image Editor Pro – Free Online Photo Editor
                </h1>
                <p className="text-[var(--color-muted)] text-base">
                  Adjust colors, apply filters, crop, rotate, draw, add text &amp; frames — 100% in your browser.
                </p>
              </div>

              <div
                className={`dose-upload-area ${isDragOver ? 'drag-over' : ''}`}
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragOver(true);
                }}
                onDragLeave={() => setIsDragOver(false)}
                onDrop={handleDrop}
              >
                <img
                  src="/upload.png"
                  alt="Upload Icon"
                  className="w-14 h-14 mx-auto mb-3 opacity-90"
                />
                <p className="text-base text-[var(--color-ink)]">
                  <strong className="text-[var(--color-accent-deep)]">Drag &amp; drop</strong> your image here, or{' '}
                  <strong className="text-[var(--color-accent-deep)]">click to browse</strong>.
                </p>
                <small className="block mt-2 font-mono-label text-xs text-[var(--color-muted)]">
                  Supports JPG, PNG, WEBP, BMP, GIF (100% client-side, zero server uploads)
                </small>
              </div>
              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileSelect} className="hidden" />
            </div>

            <div className="seo-content-section">
              {[
                {
                  title: 'How to Edit Images Online in Your Browser',
                  paragraphs: [
                    'Editing photos with Image Editor Pro is fast, private, and requires zero software installation. Start by dragging and dropping any JPG, PNG, WebP, BMP, or GIF file into the upload tray above, or click to select an image from your computer or phone.',
                    'Once your photo opens on the canvas, use the seven studio tabs on the right to fine-tune every detail. Switch between Adjust, Presets, Transform, Draw, Text, Crop, and Frame without losing your previous edits. When you are happy with the preview, pick PNG, JPG, or WebP in the top toolbar and click Download to save the finished image instantly.',
                  ],
                },
                {
                  title: '7 Built-In Studio Tools for Complete Photo Control',
                  paragraphs: [
                    'The Adjust panel gives you precision sliders for brightness, contrast, saturation, hue rotation, Gaussian blur, sharpness, color temperature, vignette, grayscale, sepia, invert, and opacity. If you prefer a quick look, the Presets tab offers curated one-click filters that balance tone and color automatically.',
                    'Need to fix orientation or framing? Open Transform to rotate in 90-degree steps, dial in a custom angle, or flip horizontally and vertically. Use Crop to drag a clean selection directly on the canvas, Draw to sketch freehand annotations with custom brush colors and sizes, Text to place custom typography anywhere on your photo, and Frame to add solid or double borders with rounded corners.',
                  ],
                },
                {
                  title: 'Why Choose Image Editor Pro',
                  paragraphs: [
                    'Unlike traditional cloud editors that upload your personal photos, ID documents, or design drafts to external servers, Image Editor Pro runs 100% locally inside your browser using HTML5 Canvas. Your files never leave your device, which means zero upload wait times, zero server storage, and complete privacy.',
                    'Every tool is completely free with no account sign-ups, no daily usage caps, and no watermarks stamped onto your exported images. Whether you are preparing product photos for an online store, polishing a blog banner, annotating a screenshot, or cropping a profile picture, you get desktop-grade editing speed right in your browser.',
                  ],
                },
                {
                  title: 'Frequently Asked Questions (FAQ)',
                  paragraphs: [
                    'Is Image Editor Pro free to use? Yes. All seven editing panels and export formats (PNG, JPG, and WebP) are 100% free with no watermarks or hidden paywalls.',
                    'Are my images safe and private? Yes. Because every filter, crop, drawing stroke, and export is computed strictly in memory on your own device, your photos are never uploaded to or stored on any server.',
                    'Which format should I choose when downloading? Choose PNG when you need lossless quality or want to preserve transparent backgrounds for logos and UI screenshots. Choose JPG for smaller photographic files, or WebP for modern websites that need fast loading times with high visual clarity.',
                  ],
                },
              ].map((item, idx) => (
                <div className="accordion-item" key={item.title}>
                  <button
                    className="accordion-header"
                    aria-expanded={openFaq === idx}
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  >
                    <span>{item.title}</span>
                    <span className="accordion-icon">{openFaq === idx ? '−' : '+'}</span>
                  </button>
                  <div
                    className={
                      openFaq === idx
                        ? 'pb-4 text-sm leading-relaxed text-[var(--color-ink-2)] space-y-2'
                        : 'hidden'
                    }
                  >
                    {item.paragraphs.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-[var(--color-ink)]">Image Editor Pro</h1>
                <p className="text-sm text-[var(--color-muted)]">
                  100% client-side editing — nothing leaves your browser
                </p>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-6">
              <div className="flex-1 min-w-0">
                <div className="bg-[var(--color-surface-card)] rounded-[14px] shadow-[var(--shadow-card)] border border-[var(--color-rule)] overflow-hidden">
                  <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-b border-[var(--color-rule)] bg-[var(--color-surface-tray)]">
                    <div className="flex items-center gap-3 min-w-0">
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-ink-2)] hover:text-[var(--color-accent-deep)] transition-colors cursor-pointer"
                      >
                        <i className="ri-image-add-line"></i>
                        Change Image
                      </button>
                      {imageInfo && (
                        <span className="font-mono-label text-xs text-[var(--color-muted)] truncate max-w-[220px]">
                          {imageInfo.name} · {imageInfo.size}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center bg-[var(--color-paper)] border border-[var(--color-rule)] rounded-[10px] p-0.5">
                        {['png', 'jpg', 'webp'].map((fmt) => (
                          <button
                            key={fmt}
                            onClick={() => setExportFormat(fmt)}
                            className={`px-3 py-1 rounded-[8px] font-mono-label text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                              exportFormat === fmt
                                ? 'bg-[var(--color-accent)] text-[var(--color-accent-ink)] shadow-sm'
                                : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]'
                            }`}
                          >
                            {fmt.toUpperCase()}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="p-4">
                    <EditorCanvas
                      imageUrl={imageUrl}
                      filters={filters}
                      transform={transform}
                      crop={crop}
                      drawMode={drawMode}
                      drawColor={drawColor}
                      drawSize={drawSize}
                      textOverlay={textOverlay}
                      onTextOverlayChange={setTextOverlay}
                      onCropChange={setCrop}
                      canvasRef={canvasRef}
                      drawHistory={drawHistory}
                      onDrawHistoryChange={setDrawHistory}
                    />
                  </div>

                  <div className="flex items-center justify-between px-5 py-3 border-t border-[var(--color-rule)] bg-[var(--color-surface-tray)]">
                    <button
                      onClick={resetAll}
                      className="flex items-center gap-1.5 text-sm font-medium text-[var(--color-muted)] hover:text-red-600 transition-colors cursor-pointer"
                    >
                      <i className="ri-refresh-line"></i>
                      Reset All
                    </button>
                    <button
                      onClick={downloadImage}
                      className="bg-[var(--color-accent)] hover:bg-[var(--color-accent-deep)] text-[var(--color-accent-ink)] px-6 py-2.5 rounded-[10px] transition-colors whitespace-nowrap cursor-pointer font-medium flex items-center gap-2 shadow-sm"
                    >
                      <i className="ri-download-line"></i>
                      Download {exportFormat.toUpperCase()}
                    </button>
                  </div>
                </div>
                <canvas ref={canvasRef} className="hidden" />
              </div>

              <div className="w-full lg:w-[310px] flex-shrink-0">
                <div className="bg-[var(--color-surface-card)] rounded-[14px] shadow-[var(--shadow-card)] border border-[var(--color-rule)] overflow-hidden lg:sticky lg:top-4">
                  <div className="flex flex-wrap border-b border-[var(--color-rule)] bg-[var(--color-surface-tray)]">
                    {TABS.map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => {
                          setActiveTab(tab.id);
                          if (tab.id !== 'draw' && tab.id !== 'crop') setDrawMode('none');
                        }}
                        className={`flex-1 min-w-[42px] flex flex-col items-center py-2.5 px-1 transition-all cursor-pointer border-b-2 ${
                          activeTab === tab.id
                            ? 'border-[var(--color-accent)] text-[var(--color-accent-deep)] bg-[var(--color-surface-card)]'
                            : 'border-transparent text-[var(--color-muted)] hover:text-[var(--color-ink)]'
                        }`}
                      >
                        <div className="w-4 h-4 flex items-center justify-center">
                          <i className={`${tab.icon} text-sm`}></i>
                        </div>
                        <span className="text-[10px] mt-0.5 font-medium whitespace-nowrap">{tab.label}</span>
                      </button>
                    ))}
                  </div>

                  <div className="p-4 max-h-[calc(100vh-200px)] overflow-y-auto">
                    {activeTab === 'adjust' && (
                      <AdjustmentsPanel filters={filters} onFilterChange={handleFilterChange} />
                    )}
                    {activeTab === 'presets' && (
                      <FilterPresetsPanel onApplyPreset={handleApplyPreset} activePreset={activePreset} />
                    )}
                    {activeTab === 'transform' && (
                      <TransformPanel
                        rotation={rotation}
                        flipH={flipH}
                        flipV={flipV}
                        onRotationChange={setRotation}
                        onFlipH={() => setFlipH(!flipH)}
                        onFlipV={() => setFlipV(!flipV)}
                        onRotateLeft={() => setRotation((rotation - 90 + 360) % 360)}
                        onRotateRight={() => setRotation((rotation + 90) % 360)}
                      />
                    )}
                    {activeTab === 'draw' && (
                      <DrawPanel
                        drawMode={drawMode}
                        drawColor={drawColor}
                        drawSize={drawSize}
                        onDrawModeChange={setDrawMode}
                        onDrawColorChange={setDrawColor}
                        onDrawSizeChange={setDrawSize}
                        onUndoDraw={() => setDrawHistory((prev) => prev.slice(0, -1))}
                        onClearDraw={() => setDrawHistory([])}
                        drawHistoryLength={drawHistory.length}
                      />
                    )}
                    {activeTab === 'text' && (
                      <TextOverlayPanel
                        textOverlay={textOverlay || { text: '', x: 50, y: 50, size: 48, color: '#ffffff', font: 'Arial' }}
                        onTextChange={setTextOverlay}
                        onClearText={() => setTextOverlay(null)}
                      />
                    )}
                    {activeTab === 'crop' && (
                      <CropPanel
                        drawMode={drawMode}
                        crop={crop}
                        onDrawModeChange={setDrawMode}
                        onApplyCrop={handleApplyCrop}
                        onCancelCrop={() => {
                          setCrop(null);
                          setDrawMode('none');
                        }}
                      />
                    )}
                    {activeTab === 'frame' && <FramePanel frame={frame} onFrameChange={setFrame} />}
                  </div>
                </div>
              </div>

              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileSelect} className="hidden" />
            </div>
          </div>
        )}
      </main>

      {showSuccess && (
        <div className="fixed bottom-6 right-6 bg-[var(--color-accent)] text-[var(--color-accent-ink)] px-5 py-3 rounded-[10px] shadow-lg flex items-center gap-2 z-50">
          <i className="ri-check-line text-lg"></i>
          Image downloaded successfully!
        </div>
      )}

      <footer className="site-footer">
        <div className="footer-content">
          <p className="copyright">&copy; 2025 imagecompress.in All Rights Reserved.</p>
          <nav className="footer-nav">
            <a href="https://www.imagecompress.in/about-us/" target="_blank" rel="noopener noreferrer">
              About Us
            </a>
            <a href="https://www.imagecompress.in/contact-us/" target="_blank" rel="noopener noreferrer">
              Contact Us
            </a>
            <a href="https://www.imagecompress.in/disclaimer/" target="_blank" rel="noopener noreferrer">
              Disclaimer
            </a>
            <a href="https://www.imagecompress.in/dmca-policy/" target="_blank" rel="noopener noreferrer">
              DMCA Policy
            </a>
            <a href="https://www.imagecompress.in/privacy-policy/" target="_blank" rel="noopener noreferrer">
              Privacy Policy
            </a>
            <a href="https://www.imagecompress.in/terms-and-conditions/" target="_blank" rel="noopener noreferrer">
              Terms and Conditions
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}
