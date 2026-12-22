import React, { useRef, useState } from 'react';
import {
  UploadCloud,
  Search,
  Trash2,
  RefreshCw,
  Crop,
  Check,
  AlertTriangle,
  Copy,
  Database,
  HardDrive,
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { MediaAsset } from '../../types';
import {
  processImageFile,
  uploadMediaToSupabaseStorage,
  safeCopyText
} from '../../utils/supabaseCms';
import { ImageCropResizeModal } from './ImageCropResizeModal';

const CATEGORIES: MediaAsset['category'][] = [
  'Hero & Banners',
  'Farm & Nursery',
  'Books & Publishing',
  'Web & Design',
  'Fertilizers',
  'Thematic Areas',
  'General'
];

interface StagedUpload {
  tempId: string;
  filename: string;
  dataUrl: string;
  blob: Blob;
  mimeType: string;
  width: number;
  height: number;
  fileSize: string;
  fileSizeBytes: number;
  category: MediaAsset['category'];
  altText: string;
}

export const MediaLibraryTab: React.FC = () => {
  const {
    mediaLibrary,
    mediaUsageMap,
    addMediaAsset,
    updateMediaAsset,
    replaceMediaAssetGlobal,
    deleteMediaAsset,
    supabaseConfig
  } = useApp();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const replaceInputRef = useRef<HTMLInputElement>(null);

  const [dragActive, setDragActive] = useState(false);
  const [stagedUploads, setStagedUploads] = useState<StagedUpload[]>([]);
  const [defaultCategory, setDefaultCategory] = useState<MediaAsset['category']>('Farm & Nursery');
  const [publishingUploads, setPublishingUploads] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const [editingCropAsset, setEditingCropAsset] = useState<MediaAsset | null>(null);
  const [replacingAsset, setReplacingAsset] = useState<MediaAsset | null>(null);
  const [deletingAsset, setDeletingAsset] = useState<MediaAsset | null>(null);

  const notify = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3200);
  };

  const stageFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const validFiles = Array.from(files).filter((f) => f.type.startsWith('image/'));
    if (validFiles.length === 0) return;

    const results: StagedUpload[] = [];
    for (const file of validFiles) {
      const processed = await processImageFile(file, { maxWidth: 1600, quality: 0.86 });
      results.push({
        tempId: `stage-${Date.now()}-${Math.random()}`,
        filename: file.name,
        dataUrl: processed.dataUrl,
        blob: processed.blob,
        mimeType: processed.mimeType,
        width: processed.width,
        height: processed.height,
        fileSize: processed.fileSizeLabel,
        fileSizeBytes: processed.fileSizeBytes,
        category: defaultCategory,
        altText: file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ')
      });
    }
    setStagedUploads((prev) => [...prev, ...results]);
  };

  const handlePublishStaged = async () => {
    if (stagedUploads.length === 0) return;
    setPublishingUploads(true);
    try {
      for (const item of stagedUploads) {
        let finalUrl = item.dataUrl;
        let provider: 'supabase' | 'local' = 'local';

        if (supabaseConfig.isConnected && supabaseConfig.url && supabaseConfig.anonKey) {
          const cloudUrl = await uploadMediaToSupabaseStorage(
            supabaseConfig.url,
            supabaseConfig.anonKey,
            item.filename,
            item.blob,
            item.mimeType
          );
          if (cloudUrl) {
            finalUrl = cloudUrl;
            provider = 'supabase';
          }
        }

        addMediaAsset({
          url: finalUrl,
          filename: item.filename,
          mimeType: item.mimeType,
          fileSize: item.fileSize,
          fileSizeBytes: item.fileSizeBytes,
          width: item.width,
          height: item.height,
          category: item.category,
          altText: item.altText,
          focalPoint: { x: 50, y: 50 },
          storageProvider: provider
        });
      }
      notify(`Added ${stagedUploads.length} image(s) to Global Media Library`);
      setStagedUploads([]);
    } finally {
      setPublishingUploads(false);
    }
  };

  const handleReplaceFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !replacingAsset) return;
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

    replaceMediaAssetGlobal(replacingAsset.id, finalUrl, {
      filename: file.name,
      mimeType: processed.mimeType,
      fileSize: processed.fileSizeLabel,
      fileSizeBytes: processed.fileSizeBytes,
      width: processed.width,
      height: processed.height,
      storageProvider: provider
    });
    notify(`Replaced "${replacingAsset.filename}" across every linked website section`);
    setReplacingAsset(null);
    e.target.value = '';
  };

  const filteredAssets = mediaLibrary.filter((asset) => {
    const matchesCat = filterCategory === 'All' || asset.category === filterCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      asset.filename.toLowerCase().includes(q) ||
      (asset.altText || '').toLowerCase().includes(q) ||
      asset.category.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="typo-h3 text-slate-900">Global Media Management Library</h2>
          <p className="typo-secondary text-slate-600 mt-1">
            Drag &amp; drop multiple images once, preview &amp; crop them, and reuse or replace them everywhere across the site.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 typo-caption text-slate-700">
            {supabaseConfig.isConnected ? (
              <>
                <Database className="w-3.5 h-3.5 text-emerald-600" /> Supabase Storage Sync Active
              </>
            ) : (
              <>
                <HardDrive className="w-3.5 h-3.5 text-amber-600" /> Local Browser Storage Mode
              </>
            )}
          </span>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 typo-secondary font-medium flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Drag & Drop Multi-File Dropzone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragActive(false);
          stageFiles(e.dataTransfer.files);
        }}
        className={`rounded-2xl border-2 border-dashed p-8 text-center transition-all ${
          dragActive
            ? 'border-[#005930] bg-emerald-50/80 shadow-inner'
            : 'border-slate-300 bg-white hover:border-emerald-500/60'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/png,image/jpeg,image/jpg,image/webp"
          className="hidden"
          onChange={(e) => {
            stageFiles(e.target.files);
            e.target.value = '';
          }}
        />
        <input
          ref={replaceInputRef}
          type="file"
          accept="image/png,image/jpeg,image/jpg,image/webp"
          className="hidden"
          onChange={handleReplaceFileSelect}
        />

        <div className="mx-auto w-14 h-14 rounded-2xl bg-emerald-100 text-[#005930] flex items-center justify-center mb-3">
          <UploadCloud className="w-7 h-7" />
        </div>
        <h3 className="typo-h4 text-slate-900">Drag &amp; Drop Multiple Images Here</h3>
        <p className="typo-secondary text-slate-500 mt-1 max-w-lg mx-auto">
          Supports JPG, JPEG, PNG &amp; WEBP. Preview, assign categories, or crop before saving into your global library.
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <select
            value={defaultCategory}
            onChange={(e) => setDefaultCategory(e.target.value as MediaAsset['category'])}
            className="px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 typo-label"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                Category: {c}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-5 py-2.5 rounded-xl bg-[#005930] hover:bg-emerald-900 text-white typo-btn flex items-center gap-2 cursor-pointer shadow-sm"
          >
            <UploadCloud className="w-4 h-4" />
            <span>Select Images to Preview</span>
          </button>
        </div>
      </div>

      {/* Preview Queue Before Publishing to Library */}
      {stagedUploads.length > 0 && (
        <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h4 className="typo-card-title text-slate-900">
                Preview Before Publishing ({stagedUploads.length} ready)
              </h4>
              <p className="typo-caption text-slate-600">
                Review metadata and alt-text, then confirm to publish into the global library.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setStagedUploads([])}
                className="px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-slate-700 typo-caption font-semibold cursor-pointer"
              >
                Clear Queue
              </button>
              <button
                type="button"
                disabled={publishingUploads}
                onClick={handlePublishStaged}
                className="px-5 py-2 rounded-xl bg-[#005930] hover:bg-emerald-900 text-white typo-btn flex items-center gap-2 cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>{publishingUploads ? 'Uploading...' : 'Publish All to Library'}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {stagedUploads.map((item) => (
              <div key={item.tempId} className="bg-white rounded-xl border border-amber-200 p-3 space-y-2.5">
                <div className="relative h-36 rounded-lg overflow-hidden bg-slate-100">
                  <img src={item.dataUrl} alt={item.altText} data-protected="true" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => setStagedUploads((prev) => prev.filter((s) => s.tempId !== item.tempId))}
                    className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/70 text-white flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <input
                  type="text"
                  value={item.altText}
                  onChange={(e) =>
                    setStagedUploads((prev) =>
                      prev.map((s) => (s.tempId === item.tempId ? { ...s, altText: e.target.value } : s))
                    )
                  }
                  placeholder="Descriptive alt text..."
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-slate-800 typo-caption"
                />
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span>{item.width}×{item.height}px</span>
                  <span>{item.fileSize}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Search & Category Filter */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by filename, alt description, or category..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-slate-800 typo-secondary outline-none focus:ring-2 focus:ring-[#005930]"
          />
        </div>
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 typo-label"
        >
          <option value="All">All Categories ({mediaLibrary.length})</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Media Asset Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filteredAssets.map((asset) => {
          const usages = mediaUsageMap[asset.id] || [];
          return (
            <div
              key={asset.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="relative h-44 bg-slate-100 overflow-hidden">
                  <img
                    src={asset.url}
                    alt={asset.altText || asset.filename}
                    data-protected="true"
                    className="w-full h-full object-cover"
                    style={{
                      objectPosition: asset.focalPoint
                        ? `${asset.focalPoint.x}% ${asset.focalPoint.y}%`
                        : '50% 50%'
                    }}
                  />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-md bg-black/70 text-white text-[11px] font-medium">
                    {asset.category}
                  </span>
                  <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md bg-white/90 text-slate-800 text-[11px] font-semibold tabular-nums">
                    {asset.fileSize}
                  </span>
                </div>

                <div className="p-4 space-y-2">
                  <div className="typo-label text-slate-900 truncate" title={asset.filename}>
                    {asset.filename}
                  </div>
                  <div className="typo-caption text-slate-500">
                    {asset.width || 1200}×{asset.height || 800} · {asset.uploadDate}
                  </div>
                  <div className="pt-1">
                    {usages.length > 0 ? (
                      <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 text-[#005930] border border-emerald-200 text-[11px] font-semibold">
                        Used in {usages.length} {usages.length === 1 ? 'place' : 'places'}
                      </div>
                    ) : (
                      <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11px] font-medium">
                        Unassigned (Available)
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="px-4 py-3 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setReplacingAsset(asset);
                    replaceInputRef.current?.click();
                  }}
                  title="Replace this image everywhere across the website"
                  className="flex-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-emerald-50 hover:border-emerald-300 text-slate-700 typo-caption font-semibold flex items-center justify-center gap-1 cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3 text-[#005930]" />
                  <span>Replace</span>
                </button>
                <button
                  type="button"
                  onClick={() => setEditingCropAsset(asset)}
                  title="Crop, resize, or reposition focal point"
                  className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-amber-50 hover:border-amber-300 text-slate-700 typo-caption font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <Crop className="w-3 h-3 text-amber-600" />
                  <span>Crop</span>
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    const ok = await safeCopyText(asset.url);
                    notify(ok ? 'Copied image URL to clipboard' : 'Image URL ready to use from library');
                  }}
                  title="Copy image URL"
                  className="p-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeletingAsset(asset)}
                  title="Delete from library"
                  className="p-1.5 rounded-lg bg-white border border-slate-200 hover:bg-red-50 hover:border-red-300 text-red-600 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Crop & Reposition Modal */}
      {editingCropAsset && (
        <ImageCropResizeModal
          imageUrl={editingCropAsset.url}
          initialFocalPoint={editingCropAsset.focalPoint}
          onClose={() => setEditingCropAsset(null)}
          onApply={(processed, focal) => {
            replaceMediaAssetGlobal(editingCropAsset.id, processed.dataUrl, {
              width: processed.width,
              height: processed.height,
              fileSize: processed.fileSizeLabel,
              fileSizeBytes: processed.fileSizeBytes,
              focalPoint: focal
            });
            updateMediaAsset({ ...editingCropAsset, focalPoint: focal, url: processed.dataUrl });
            notify(`Updated crop & focal position for "${editingCropAsset.filename}" across the site`);
            setEditingCropAsset(null);
          }}
        />
      )}

      {/* Delete Confirmation Modal with Active Usage Warning */}
      {deletingAsset && (
        <div className="fixed inset-0 z-[100] bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="typo-card-title text-slate-900">Delete Media Asset?</h3>
                <p className="typo-secondary text-slate-600 mt-1">
                  You are removing <strong>{deletingAsset.filename}</strong> from the Media Library.
                </p>
              </div>
            </div>

            {(mediaUsageMap[deletingAsset.id] || []).length > 0 && (
              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 space-y-1.5">
                <div className="typo-caption font-bold text-amber-900">
                  Warning: Currently referenced in:
                </div>
                <ul className="list-disc pl-4 space-y-0.5 text-xs text-amber-800 max-h-28 overflow-y-auto">
                  {mediaUsageMap[deletingAsset.id].map((loc) => (
                    <li key={loc}>{loc}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setDeletingAsset(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 typo-btn cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  deleteMediaAsset(deletingAsset.id);
                  notify(`Deleted "${deletingAsset.filename}" from Media Library`);
                  setDeletingAsset(null);
                }}
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white typo-btn cursor-pointer"
              >
                Delete Permanently
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
