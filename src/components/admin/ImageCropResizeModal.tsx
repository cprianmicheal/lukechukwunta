import React, { useState } from 'react';
import { X, Crop, Check, RotateCcw, Sliders } from 'lucide-react';
import { processImageDataUrl, ProcessedImageResult } from '../../utils/supabaseCms';

interface ImageCropResizeModalProps {
  imageUrl: string;
  initialFocalPoint?: { x: number; y: number };
  onClose: () => void;
  onApply: (result: ProcessedImageResult, focalPoint: { x: number; y: number }) => void;
}

const ASPECT_OPTIONS: { label: string; value: number | undefined }[] = [
  { label: 'Original', value: undefined },
  { label: '16:9 Hero', value: 16 / 9 },
  { label: '4:3 Card', value: 4 / 3 },
  { label: '1:1 Square', value: 1 }
];

export const ImageCropResizeModal: React.FC<ImageCropResizeModalProps> = ({
  imageUrl,
  initialFocalPoint,
  onClose,
  onApply
}) => {
  const [aspect, setAspect] = useState<number | undefined>(undefined);
  const [zoom, setZoom] = useState<number>(1);
  const [maxWidth, setMaxWidth] = useState<number>(1400);
  const [focalX, setFocalX] = useState<number>(initialFocalPoint?.x ?? 50);
  const [focalY, setFocalY] = useState<number>(initialFocalPoint?.y ?? 50);
  const [quality, setQuality] = useState<number>(0.88);
  const [applying, setApplying] = useState(false);

  const handleApply = async () => {
    setApplying(true);
    try {
      const processed = await processImageDataUrl(imageUrl, {
        cropAspect: aspect,
        cropZoom: zoom,
        focalX,
        focalY,
        maxWidth,
        quality
      });
      onApply(processed, { x: focalX, y: focalY });
    } finally {
      setApplying(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-3xl w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 text-[#005930] flex items-center justify-center">
              <Crop className="w-4 h-4" />
            </div>
            <div>
              <h3 className="typo-card-title text-slate-900">Crop, Resize & Reposition</h3>
              <p className="typo-caption text-slate-500">
                Adjust crop ratio, zoom, output width, and CSS focal position
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-200 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Interactive Preview Canvas */}
          <div className="md:col-span-7 space-y-3">
            <div
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
                const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
                setFocalX(Math.max(0, Math.min(100, x)));
                setFocalY(Math.max(0, Math.min(100, y)));
              }}
              className="relative w-full h-72 sm:h-80 rounded-xl overflow-hidden bg-slate-900 border border-slate-300 cursor-crosshair select-none"
              title="Click anywhere to reposition image focal center"
            >
              <img
                src={imageUrl}
                alt="Crop preview"
                data-protected="true"
                className="w-full h-full object-cover transition-transform duration-200"
                style={{
                  objectPosition: `${focalX}% ${focalY}%`,
                  transform: `scale(${zoom})`,
                  transformOrigin: `${focalX}% ${focalY}%`
                }}
              />
              {/* Focal point indicator */}
              <div
                className="absolute w-6 h-6 -ml-3 -mt-3 rounded-full border-2 border-amber-400 bg-amber-400/25 pointer-events-none shadow-md"
                style={{ left: `${focalX}%`, top: `${focalY}%` }}
              />
              <div className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-md bg-black/70 text-white typo-caption">
                Click image to reposition · Focal {focalX}% × {focalY}%
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="md:col-span-5 space-y-4">
            <div>
              <label className="typo-label text-slate-700 block mb-1.5">Crop Aspect Ratio</label>
              <div className="grid grid-cols-2 gap-2">
                {ASPECT_OPTIONS.map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => setAspect(opt.value)}
                    className={`px-3 py-2 rounded-lg typo-caption font-semibold border transition-all cursor-pointer ${
                      aspect === opt.value
                        ? 'bg-[#005930] text-white border-[#005930]'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="typo-label text-slate-700">Zoom / Tight Crop</label>
                <span className="typo-caption tabular-nums text-slate-600">{zoom.toFixed(1)}x</span>
              </div>
              <input
                type="range"
                min="1"
                max="2.4"
                step="0.1"
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="w-full accent-[#005930]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="typo-label text-slate-700">Resize Max Width</label>
                <span className="typo-caption tabular-nums text-slate-600">{maxWidth}px</span>
              </div>
              <input
                type="range"
                min="600"
                max="1920"
                step="100"
                value={maxWidth}
                onChange={(e) => setMaxWidth(Number(e.target.value))}
                className="w-full accent-[#005930]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="typo-caption text-slate-600">Horizontal</label>
                  <span className="typo-caption tabular-nums text-slate-700">{focalX}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={focalX}
                  onChange={(e) => setFocalX(Number(e.target.value))}
                  className="w-full accent-[#005930]"
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="typo-caption text-slate-600">Vertical</label>
                  <span className="typo-caption tabular-nums text-slate-700">{focalY}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={focalY}
                  onChange={(e) => setFocalY(Number(e.target.value))}
                  className="w-full accent-[#005930]"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="typo-label text-slate-700 flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-slate-500" /> Compression Quality
                </label>
                <span className="typo-caption tabular-nums text-slate-600">{Math.round(quality * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.6"
                max="0.96"
                step="0.02"
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="w-full accent-[#005930]"
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setAspect(undefined);
                setZoom(1);
                setMaxWidth(1400);
                setFocalX(50);
                setFocalY(50);
              }}
              className="w-full py-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 typo-caption flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Framing
            </button>
          </div>
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 typo-btn cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={applying}
            onClick={handleApply}
            className="px-5 py-2.5 rounded-xl bg-[#005930] hover:bg-emerald-900 text-white typo-btn flex items-center gap-2 cursor-pointer disabled:opacity-60"
          >
            <Check className="w-4 h-4" />
            <span>{applying ? 'Processing...' : 'Apply & Optimize'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
