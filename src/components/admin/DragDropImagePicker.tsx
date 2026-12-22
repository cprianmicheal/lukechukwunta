import React, { useRef, useState } from 'react';
import { UploadCloud, Image as ImageIcon, FolderOpen, Crop, X, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { MediaAsset } from '../../types';
import { processImageFile, uploadMediaToSupabaseStorage } from '../../utils/supabaseCms';
import { ImageCropResizeModal } from './ImageCropResizeModal';

interface DragDropImagePickerProps {
  value: string;
  onChange: (newUrl: string) => void;
  category?: MediaAsset['category'];
  label?: string;
  helperText?: string;
}

export const DragDropImagePicker: React.FC<DragDropImagePickerProps> = ({
  value,
  onChange,
  category = 'General',
  label = 'Upload or Pick Image',
  helperText = 'Drag & drop JPG, JPEG, PNG or WEBP here, or pick from Global Media Library'
}) => {
  const { mediaLibrary, addMediaAsset, supabaseConfig } = useApp();
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [cropOpen, setCropOpen] = useState(false);

  const handleFiles = async (fileList: FileList | null) => {
    const file = fileList?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    setUploading(true);
    try {
      const processed = await processImageFile(file, { maxWidth: 1600, quality: 0.86 });
      let finalUrl = processed.dataUrl;
      let provider: 'supabase' | 'local' = 'local';

      if (supabaseConfig.isConnected && supabaseConfig.url && supabaseConfig.anonKey) {
        const cloudUrl = await uploadMediaToSupabaseStorage(
          supabaseConfig.url,
          supabaseConfig.anonKey,
          file.name,
          processed.blob,
          processed.mimeType
        );
        if (cloudUrl) {
          finalUrl = cloudUrl;
          provider = 'supabase';
        }
      }

      addMediaAsset({
        url: finalUrl,
        filename: file.name,
        mimeType: processed.mimeType,
        fileSize: processed.fileSizeLabel,
        fileSizeBytes: processed.fileSizeBytes,
        width: processed.width,
        height: processed.height,
        category,
        altText: file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' '),
        focalPoint: { x: 50, y: 50 },
        storageProvider: provider
      });

      onChange(finalUrl);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2.5">
      {label && <label className="typo-label text-slate-700 block">{label}</label>}

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragActive(false);
          handleFiles(e.dataTransfer.files);
        }}
        className={`relative rounded-xl border-2 border-dashed transition-all p-4 ${
          dragActive
            ? 'border-[#005930] bg-emerald-50/70'
            : 'border-slate-300 bg-slate-50/70 hover:border-emerald-500/60'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/jpg,image/webp"
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />

        <div className="flex flex-col sm:flex-row items-center gap-4">
          {/* Preview Box */}
          <div className="w-28 h-20 rounded-lg overflow-hidden bg-slate-200 border border-slate-300 flex-shrink-0 flex items-center justify-center">
            {value ? (
              <img src={value} alt="Selected visual" data-protected="true" className="w-full h-full object-cover" />
            ) : (
              <ImageIcon className="w-7 h-7 text-slate-400" />
            )}
          </div>

          <div className="flex-1 text-center sm:text-left space-y-2">
            <p className="typo-caption text-slate-600">{uploading ? 'Processing & optimizing image...' : helperText}</p>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="px-3 py-1.5 rounded-lg bg-[#005930] hover:bg-emerald-900 text-white typo-caption font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <UploadCloud className="w-3.5 h-3.5" />
                <span>Drop / Browse File</span>
              </button>
              <button
                type="button"
                onClick={() => setLibraryOpen(true)}
                className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 typo-caption font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <FolderOpen className="w-3.5 h-3.5 text-[#005930]" />
                <span>Media Library ({mediaLibrary.length})</span>
              </button>
              {value && (
                <button
                  type="button"
                  onClick={() => setCropOpen(true)}
                  className="px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-300 hover:bg-amber-100 text-amber-900 typo-caption font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <Crop className="w-3.5 h-3.5" />
                  <span>Crop / Resize</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Media Library Picker Modal */}
      {libraryOpen && (
        <div className="fixed inset-0 z-[95] bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[85vh] overflow-hidden flex flex-col shadow-2xl border border-slate-200">
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h3 className="typo-card-title text-slate-900">Select Image From Global Media Library</h3>
                <p className="typo-caption text-slate-500">
                  Every uploaded image is reusable across homepage, stores, blogs, and banners
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLibraryOpen(false)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {mediaLibrary.map((asset) => {
                const isSelected = value === asset.url;
                return (
                  <button
                    key={asset.id}
                    type="button"
                    onClick={() => {
                      onChange(asset.url);
                      setLibraryOpen(false);
                    }}
                    className={`group text-left rounded-xl overflow-hidden border transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#005930] ring-2 ring-[#005930]/30 bg-emerald-50/40'
                        : 'border-slate-200 hover:border-emerald-400 bg-white'
                    }`}
                  >
                    <div className="relative h-28 bg-slate-100 overflow-hidden">
                      <img
                        src={asset.url}
                        alt={asset.altText || asset.filename}
                        data-protected="true"
                        className="w-full h-full object-cover"
                      />
                      {isSelected && (
                        <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[#005930] text-white flex items-center justify-center shadow">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                      )}
                    </div>
                    <div className="p-2.5">
                      <div className="typo-caption font-semibold text-slate-900 truncate">{asset.filename}</div>
                      <div className="text-[11px] text-slate-500 truncate">
                        {asset.category} · {asset.fileSize}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Crop & Resize Modal */}
      {cropOpen && value && (
        <ImageCropResizeModal
          imageUrl={value}
          onClose={() => setCropOpen(false)}
          onApply={(res, focal) => {
            addMediaAsset({
              url: res.dataUrl,
              filename: `cropped-${Date.now()}.webp`,
              mimeType: res.mimeType,
              fileSize: res.fileSizeLabel,
              fileSizeBytes: res.fileSizeBytes,
              width: res.width,
              height: res.height,
              category,
              focalPoint: focal,
              storageProvider: 'local'
            });
            onChange(res.dataUrl);
            setCropOpen(false);
          }}
        />
      )}
    </div>
  );
};
