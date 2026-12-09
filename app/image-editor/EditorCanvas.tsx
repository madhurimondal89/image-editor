'use client';

import { useRef, useEffect, useState, useCallback } from 'react';

interface EditorCanvasProps {
  imageUrl: string;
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
  transform: {
    rotation: number;
    flipH: boolean;
    flipV: boolean;
  };
  crop: { x: number; y: number; w: number; h: number } | null;
  drawMode: string;
  drawColor: string;
  drawSize: number;
  textOverlay: {
    text: string;
    x: number;
    y: number;
    size: number;
    color: string;
    font: string;
  } | null;
  onTextOverlayChange?: (overlay: {
    text: string;
    x: number;
    y: number;
    size: number;
    color: string;
    font: string;
  } | null) => void;
  onCropChange: (crop: { x: number; y: number; w: number; h: number } | null) => void;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  drawHistory: Array<{
    points: Array<{ x: number; y: number }>;
    color: string;
    size: number;
    tool: string;
  }>;
  onDrawHistoryChange: (
    history: Array<{
      points: Array<{ x: number; y: number }>;
      color: string;
      size: number;
      tool: string;
    }>
  ) => void;
}

export default function EditorCanvas({
  imageUrl,
  filters,
  transform,
  crop,
  drawMode,
  drawColor,
  drawSize,
  textOverlay,
  onTextOverlayChange,
  onCropChange,
  canvasRef,
  drawHistory,
  onDrawHistoryChange,
}: EditorCanvasProps) {
  const displayRef = useRef<HTMLCanvasElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const bgCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const [isDrawing, setIsDrawing] = useState(false);
  const [currentStroke, setCurrentStroke] = useState<Array<{ x: number; y: number }>>([]);
  const [cropStart, setCropStart] = useState<{ x: number; y: number } | null>(null);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [isDraggingText, setIsDraggingText] = useState(false);
  const [textDragOffset, setTextDragOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted || typeof window === 'undefined') return;

    setImgLoaded(false);

    const img = document.createElement('img');
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      imgRef.current = img;
      setImgLoaded(true);
    };
    img.onerror = (e) => {
      console.error('Failed to load image:', e);
      setImgLoaded(false);
    };
    img.src = imageUrl;

    return () => {
      imgRef.current = null;
    };
  }, [imageUrl, isMounted]);

  const getCanvasCoords = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = displayRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();

    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  }, []);

  useEffect(() => {
    if (!imgRef.current || !imgLoaded) return;
    
    if (!bgCanvasRef.current) {
      bgCanvasRef.current = document.createElement('canvas');
    }
    
    const bgCanvas = bgCanvasRef.current;
    const img = imgRef.current;
    bgCanvas.width = img.width;
    bgCanvas.height = img.height;
    
    const ctx = bgCanvas.getContext('2d');
    if (!ctx) return;
    
    ctx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
    ctx.save();
    
    const filterStr = `
      brightness(${filters.brightness}%)
      contrast(${filters.contrast}%)
      saturate(${filters.saturation}%)
      hue-rotate(${filters.hue}deg)
      blur(${filters.blur}px)
      grayscale(${filters.grayscale}%)
      sepia(${filters.sepia}%)
      invert(${filters.invert}%)
      opacity(${filters.opacity}%)
    `.trim().replace(/\s+/g, ' ');
    ctx.filter = filterStr;

    ctx.translate(bgCanvas.width / 2, bgCanvas.height / 2);
    ctx.rotate((transform.rotation * Math.PI) / 180);
    ctx.scale(transform.flipH ? -1 : 1, transform.flipV ? -1 : 1);
    ctx.drawImage(img, -img.width / 2, -img.height / 2);
    ctx.restore();

    if (filters.temperature !== 0) {
      ctx.save();
      const temp = filters.temperature;
      ctx.globalCompositeOperation = 'overlay';
      ctx.fillStyle =
        temp > 0
          ? `rgba(255,140,0,${temp / 300})`
          : `rgba(0,100,255,${Math.abs(temp) / 300})`;
      ctx.fillRect(0, 0, bgCanvas.width, bgCanvas.height);
      ctx.restore();
    }

    if (filters.vignette > 0) {
      ctx.save();
      const gradient = ctx.createRadialGradient(
        bgCanvas.width / 2,
        bgCanvas.height / 2,
        bgCanvas.width * 0.3,
        bgCanvas.width / 2,
        bgCanvas.height / 2,
        bgCanvas.width * 0.7
      );
      gradient.addColorStop(0, 'rgba(0,0,0,0)');
      gradient.addColorStop(1, `rgba(0,0,0,${filters.vignette / 100})`);
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, bgCanvas.width, bgCanvas.height);
      ctx.restore();
    }
  }, [filters, transform, imgLoaded, imageUrl]);

  const renderCanvas = useCallback(() => {
    const canvas = displayRef.current;
    
    if (!canvas || !imgLoaded || !bgCanvasRef.current) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      console.error('Unable to obtain 2D context');
      return;
    }

    canvas.width = bgCanvasRef.current.width;
    canvas.height = bgCanvasRef.current.height;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bgCanvasRef.current, 0, 0);


    drawHistory.forEach((stroke) => {
      if (stroke.points.length < 2) return;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = stroke.size;
      if (stroke.tool === 'eraser') {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.strokeStyle = 'rgba(0,0,0,1)';
      } else {
        ctx.strokeStyle = stroke.color;
      }
      ctx.beginPath();
      ctx.moveTo(stroke.points[0].x, stroke.points[0].y);
      for (let i = 1; i < stroke.points.length; i++) {
        ctx.lineTo(stroke.points[i].x, stroke.points[i].y);
      }
      ctx.stroke();
      ctx.restore();
    });

    if (isDrawing && currentStroke.length > 1) {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = drawSize;
      if (drawMode === 'eraser') {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.strokeStyle = 'rgba(0,0,0,1)';
      } else {
        ctx.strokeStyle = drawColor;
      }
      ctx.beginPath();
      ctx.moveTo(currentStroke[0].x, currentStroke[0].y);
      for (let i = 1; i < currentStroke.length; i++) {
        ctx.lineTo(currentStroke[i].x, currentStroke[i].y);
      }
      ctx.stroke();
      ctx.restore();
    }

    if (textOverlay && textOverlay.text) {
      ctx.save();
      ctx.font = `${textOverlay.size}px ${textOverlay.font}`;
      ctx.fillStyle = textOverlay.color;
      ctx.textBaseline = 'top';
      const lines = textOverlay.text.split('\n');
      
      // Draw dashed border if dragging
      if (isDraggingText) {
        let maxWidth = 0;
        lines.forEach(line => {
          const w = ctx.measureText(line).width;
          if (w > maxWidth) maxWidth = w;
        });
        const totalHeight = lines.length * textOverlay.size * 1.2;
        ctx.strokeStyle = '#3b82f6'; // blue-500
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        ctx.strokeRect(textOverlay.x - 5, textOverlay.y - 5, maxWidth + 10, totalHeight + 10);
      }
      
      lines.forEach((line, i) => {
        ctx.fillText(line, textOverlay.x, textOverlay.y + i * textOverlay.size * 1.2);
      });
      ctx.restore();
    }

    if (canvasRef?.current) {
      const offscreen = canvasRef.current;
      offscreen.width = canvas.width;
      offscreen.height = canvas.height;
      const offCtx = offscreen.getContext('2d');
      if (offCtx) {
        offCtx.drawImage(canvas, 0, 0);
      } else {
        console.warn('Failed to get 2D context for off‑screen canvas');
      }
    }

    if (crop) {
      ctx.save();
      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      ctx.beginPath();
      ctx.rect(0, 0, canvas.width, canvas.height);
      ctx.rect(crop.x, crop.y, crop.w, crop.h);
      ctx.fill('evenodd');
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      ctx.strokeRect(crop.x, crop.y, crop.w, crop.h);
      ctx.restore();
    }
  }, [
    filters,
    transform,
    crop,
    drawHistory,
    currentStroke,
    isDrawing,
    drawMode,
    drawColor,
    drawSize,
    textOverlay,
    isDraggingText,
    imgLoaded,
    canvasRef,
  ]);

  useEffect(() => {
    renderCanvas();
  }, [renderCanvas]);

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const coords = getCanvasCoords(e);
    
    if (drawMode === 'none' && textOverlay && textOverlay.text && onTextOverlayChange) {
      const canvas = displayRef.current;
      const ctx = canvas?.getContext('2d');
      if (ctx) {
        ctx.font = `${textOverlay.size}px ${textOverlay.font}`;
        const lines = textOverlay.text.split('\n');
        let maxWidth = 0;
        lines.forEach(line => {
          const w = ctx.measureText(line).width;
          if (w > maxWidth) maxWidth = w;
        });
        const totalHeight = lines.length * textOverlay.size * 1.2;
        
        // Add 10px padding for easier grabbing
        if (
          coords.x >= textOverlay.x - 10 &&
          coords.x <= textOverlay.x + maxWidth + 10 &&
          coords.y >= textOverlay.y - 10 &&
          coords.y <= textOverlay.y + totalHeight + 10
        ) {
          setIsDraggingText(true);
          setTextDragOffset({
            x: coords.x - textOverlay.x,
            y: coords.y - textOverlay.y
          });
          return;
        }
      }
    }
    
    if (drawMode === 'crop') {
      setCropStart(coords);
      onCropChange(null);
    } else if (drawMode === 'draw' || drawMode === 'eraser') {
      setIsDrawing(true);
      setCurrentStroke([coords]);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const coords = getCanvasCoords(e);
    
    if (isDraggingText && textOverlay && onTextOverlayChange) {
      onTextOverlayChange({
        ...textOverlay,
        x: coords.x - textDragOffset.x,
        y: coords.y - textDragOffset.y
      });
      return;
    }
    
    if (drawMode === 'crop' && cropStart) {
      onCropChange({
        x: Math.min(cropStart.x, coords.x),
        y: Math.min(cropStart.y, coords.y),
        w: Math.abs(coords.x - cropStart.x),
        h: Math.abs(coords.y - cropStart.y),
      });
    } else if (isDrawing && (drawMode === 'draw' || drawMode === 'eraser')) {
      setCurrentStroke((prev) => [...prev, coords]);
    }
  };

  const handleMouseUp = () => {
    if (isDraggingText) {
      setIsDraggingText(false);
      return;
    }
    
    if (drawMode === 'crop') {
      setCropStart(null);
    } else if (isDrawing && (drawMode === 'draw' || drawMode === 'eraser')) {
      if (currentStroke.length > 1) {
        onDrawHistoryChange([
          ...drawHistory,
          {
            points: currentStroke,
            color: drawColor,
            size: drawSize,
            tool: drawMode,
          },
        ]);
      }
      setIsDrawing(false);
      setCurrentStroke([]);
    }
  };

  const cursorStyle =
    isDraggingText ? 'grabbing' :
    (drawMode === 'none' && textOverlay) ? 'grab' :
    (drawMode === 'draw' || drawMode === 'eraser' ? 'crosshair' : drawMode === 'crop' ? 'crosshair' : 'default');

  if (!isMounted) {
    return (
      <div className="bg-[#1a1a2e] rounded-lg overflow-hidden flex items-center justify-center min-h-[450px] p-4">
        <div className="text-gray-400">Loading...</div>
      </div>
    );
  }

  return (
    <div className="bg-[#1a1a2e] rounded-lg overflow-hidden flex items-center justify-center min-h-[450px] p-4">
      <canvas
        ref={displayRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        className="max-w-full max-h-[550px] object-contain"
        style={{ cursor: cursorStyle }}
      />
    </div>
  );
}
