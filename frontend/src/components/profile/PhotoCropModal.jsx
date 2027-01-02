import React, { useState, useRef, useEffect } from 'react';
import { X, ZoomIn, ZoomOut, RotateCw, Check, Move } from 'lucide-react';

const CROP_VIEWPORT_SIZE = 240;
const OUTPUT_SIZE = 400;

export default function PhotoCropModal({ imageSrc, onCancel, onCropComplete }) {
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [naturalSize, setNaturalSize] = useState({ width: 0, height: 0 });
  const [dragging, setDragging] = useState(false);

  const dragStartRef = useRef({ x: 0, y: 0, startX: 0, startY: 0 });
  const imgRef = useRef(null);

  useEffect(() => {
    setZoom(1);
    setRotation(0);
    setOffset({ x: 0, y: 0 });
  }, [imageSrc]);

  if (!imageSrc) return null;

  const baseScale =
    naturalSize.width && naturalSize.height
      ? Math.max(
          CROP_VIEWPORT_SIZE / naturalSize.width,
          CROP_VIEWPORT_SIZE / naturalSize.height
        )
      : 1;

  const effectiveScale = baseScale * zoom;

  const handlePointerDown = (e) => {
    e.preventDefault();
    setDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      startX: offset.x,
      startY: offset.y,
    };
  };

  const handlePointerMove = (e) => {
    if (!dragging) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setOffset({
      x: dragStartRef.current.startX + dx,
      y: dragStartRef.current.startY + dy,
    });
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  const handleApplyCrop = () => {
    const img = imgRef.current;
    if (!img || !naturalSize.width || !naturalSize.height) return;

    const canvas = document.createElement('canvas');
    canvas.width = OUTPUT_SIZE;
    canvas.height = OUTPUT_SIZE;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const ratio = OUTPUT_SIZE / CROP_VIEWPORT_SIZE;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, OUTPUT_SIZE, OUTPUT_SIZE);

    ctx.save();
    ctx.translate(
      OUTPUT_SIZE / 2 + offset.x * ratio,
      OUTPUT_SIZE / 2 + offset.y * ratio
    );
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.scale(effectiveScale * ratio, effectiveScale * ratio);
    ctx.drawImage(
      img,
      -naturalSize.width / 2,
      -naturalSize.height / 2,
      naturalSize.width,
      naturalSize.height
    );
    ctx.restore();

    const croppedDataUrl = canvas.toDataURL('image/jpeg', 0.9);
    onCropComplete(croppedDataUrl);
  };

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-slate-900/65 backdrop-blur-sm font-inter"
      role="dialog"
      aria-modal="true"
      aria-label="Crop profile photo"
    >
      <div className="w-full max-w-[380px] bg-white rounded-[20px] shadow-2xl border border-slate-100 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <div>
            <h3 className="text-[16px] font-bold text-[#0F172A]">
              Crop profile photo
            </h3>
            <p className="text-[11.5px] text-[#64748B] mt-0.5 flex items-center gap-1">
              <Move className="w-3 h-3" />
              <span>Drag to reposition, pinch or slide to zoom</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close crop dialog"
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Crop Canvas Area */}
        <div className="p-5 flex flex-col items-center bg-[#F8FAFC]">
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            className={`relative rounded-full overflow-hidden border-[3px] border-[#0B7CE6] shadow-lg bg-slate-900/10 touch-none select-none ${
              dragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
            style={{
              width: `${CROP_VIEWPORT_SIZE}px`,
              height: `${CROP_VIEWPORT_SIZE}px`,
            }}
          >
            <img
              ref={imgRef}
              src={imageSrc}
              alt="Crop preview"
              draggable={false}
              onLoad={(e) => {
                setNaturalSize({
                  width: e.currentTarget.naturalWidth,
                  height: e.currentTarget.naturalHeight,
                });
              }}
              className="absolute top-1/2 left-1/2 max-w-none pointer-events-none select-none"
              style={{
                transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px)) rotate(${rotation}deg) scale(${effectiveScale})`,
                transformOrigin: 'center center',
              }}
            />
          </div>

          {/* Controls: Zoom & Rotate */}
          <div className="w-full mt-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(1, Number((z - 0.2).toFixed(2))))}
                aria-label="Zoom out"
                className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
              >
                <ZoomOut className="w-4 h-4" />
              </button>

              <input
                type="range"
                min="1"
                max="3"
                step="0.05"
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="flex-1 accent-[#0B7CE6] cursor-pointer"
                aria-label="Zoom level"
              />

              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(3, Number((z + 0.2).toFixed(2))))}
                aria-label="Zoom in"
                className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
              >
                <ZoomIn className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setRotation((r) => (r + 90) % 360)}
                aria-label="Rotate 90 degrees"
                title="Rotate 90°"
                className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
              >
                <RotateCw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-5 py-3.5 border-t border-slate-100 flex items-center justify-end gap-2.5 bg-white">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-full border border-slate-200 text-[#0F172A] text-[13px] font-semibold hover:bg-slate-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleApplyCrop}
            className="px-5 py-2 rounded-full bg-gradient-to-r from-[#0061CD] to-[#34A4F6] text-white text-[13px] font-semibold shadow-[0_6px_16px_rgba(14,133,242,0.28)] inline-flex items-center gap-1.5 active:scale-[0.98] transition-transform"
          >
            <Check className="w-4 h-4" />
            <span>Crop &amp; Save</span>
          </button>
        </div>
      </div>
    </div>
  );
}
