import React, { useState } from 'react';
import {
  Shuffle,
  SlidersHorizontal,
  PlayCircle,
  Lock,
  ArrowUp,
  ArrowDown,
  Check,
  ShieldCheck,
  Plus,
  Trash2
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { GalleryDisplayMode, ImageCollectionConfig } from '../../types';
import { PROTECTED_BRAND_ASSETS, resolveCollectionImages } from '../../utils/supabaseCms';

const MODE_OPTIONS: {
  mode: GalleryDisplayMode;
  label: string;
  desc: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  { mode: 'random', label: 'Random Display', desc: 'Shuffles uploaded images on reload or publish', icon: Shuffle },
  { mode: 'manual', label: 'Manual Order', desc: 'Displays exact images in the order you choose', icon: SlidersHorizontal },
  { mode: 'slideshow', label: 'Auto Slideshow', desc: 'Automatically rotates across your selected pool', icon: PlayCircle },
  { mode: 'fixed', label: 'Fixed Featured', desc: 'Locks a single chosen featured image in place', icon: Lock }
];

export const CollectionsTab: React.FC = () => {
  const {
    imageCollections,
    updateImageCollection,
    mediaLibrary,
    shuffleSeed,
    reshuffleCollections
  } = useApp();

  const [selectedId, setSelectedId] = useState<string>(imageCollections[0]?.id || 'col-hero-gallery');
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const activeCollection =
    imageCollections.find((c) => c.id === selectedId) || imageCollections[0];

  const handleSaveCollection = (updated: ImageCollectionConfig) => {
    updateImageCollection(updated);
    setSavedNotice(`Saved "${updated.name}" (${updated.mode} mode)`);
    setTimeout(() => setSavedNotice(null), 2600);
  };

  if (!activeCollection) return null;

  const eligibleAssets = mediaLibrary.filter((a) => !PROTECTED_BRAND_ASSETS.has(a.url));
  const resolvedPreview = resolveCollectionImages(activeCollection, mediaLibrary, [], shuffleSeed);

  const toggleAssetInCollection = (assetId: string) => {
    const exists = activeCollection.imageIds.includes(assetId);
    const nextIds = exists
      ? activeCollection.imageIds.filter((id) => id !== assetId)
      : [...activeCollection.imageIds, assetId];
    handleSaveCollection({ ...activeCollection, imageIds: nextIds });
  };

  const moveAsset = (index: number, dir: -1 | 1) => {
    const next = [...activeCollection.imageIds];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    handleSaveCollection({ ...activeCollection, imageIds: next });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="typo-h3 text-slate-900">Image Collections &amp; Random Display System</h2>
          <p className="typo-secondary text-slate-600 mt-1">
            Configure Random, Manual, Slideshow, or Fixed image rules per website section.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            reshuffleCollections();
            setSavedNotice('Generated fresh non-repeating random display order!');
            setTimeout(() => setSavedNotice(null), 2200);
          }}
          className="px-4 py-2.5 rounded-xl bg-[#005930] hover:bg-emerald-900 text-white typo-btn flex items-center gap-2 cursor-pointer"
        >
          <Shuffle className="w-4 h-4" />
          <span>Reshuffle Random Preview</span>
        </button>
      </div>

      {/* Brand Protection Banner */}
      <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-[#005930] flex-shrink-0 mt-0.5" />
        <div>
          <div className="typo-label text-emerald-950">Protected Identity Guard Active</div>
          <p className="typo-caption text-emerald-800 mt-0.5">
            Official Company Logo and Founder/CEO Portrait are permanently protected from random replacement across all sections.
          </p>
        </div>
      </div>

      {savedNotice && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 typo-secondary font-medium flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-600" />
          <span>{savedNotice}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left List of Designated Sections */}
        <div className="lg:col-span-4 space-y-2.5">
          {imageCollections.map((col) => {
            const isActive = col.id === activeCollection.id;
            return (
              <button
                key={col.id}
                type="button"
                onClick={() => setSelectedId(col.id)}
                className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#005930] text-white border-[#005930] shadow-md'
                    : 'bg-white text-slate-900 border-slate-200 hover:border-emerald-400'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="typo-card-title text-sm font-bold">{col.name}</span>
                  <span
                    className={`px-2 py-0.5 rounded text-[11px] font-semibold uppercase ${
                      isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {col.mode}
                  </span>
                </div>
                <p className={`typo-caption mt-1 ${isActive ? 'text-emerald-100' : 'text-slate-500'}`}>
                  {col.imageIds.length} images assigned · {col.enabled ? 'Active' : 'Paused'}
                </p>
              </button>
            );
          })}
        </div>

        {/* Right Collection Editor */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <h3 className="typo-h4 text-slate-900">{activeCollection.name}</h3>
              <p className="typo-secondary text-slate-600 mt-1">{activeCollection.description}</p>
            </div>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={activeCollection.enabled}
                onChange={(e) =>
                  handleSaveCollection({ ...activeCollection, enabled: e.target.checked })
                }
                className="w-4 h-4 accent-[#005930]"
              />
              <span className="typo-label text-slate-800">Section Display Enabled</span>
            </label>
          </div>

          {/* 4 Display Mode Choices */}
          <div className="space-y-2.5">
            <label className="typo-label text-slate-700 block">Display Mode</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {MODE_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const active = activeCollection.mode === opt.mode;
                return (
                  <button
                    key={opt.mode}
                    type="button"
                    onClick={() => handleSaveCollection({ ...activeCollection, mode: opt.mode })}
                    className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex items-start gap-3 ${
                      active
                        ? 'border-[#005930] bg-emerald-50/70 ring-1 ring-[#005930]'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        active ? 'bg-[#005930] text-white' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="typo-label text-slate-900">{opt.label}</div>
                      <div className="typo-caption text-slate-500 mt-0.5">{opt.desc}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Slideshow Interval OR Fixed Primary Picker */}
          {activeCollection.mode === 'slideshow' && (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="typo-label text-slate-800">Slideshow Rotation Speed</div>
                <div className="typo-caption text-slate-500">Time each image remains visible before rotating</div>
              </div>
              <select
                value={activeCollection.intervalMs}
                onChange={(e) =>
                  handleSaveCollection({ ...activeCollection, intervalMs: Number(e.target.value) })
                }
                className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white typo-label text-slate-800"
              >
                <option value={3000}>3.0 seconds (Fast)</option>
                <option value={4800}>4.8 seconds (Balanced)</option>
                <option value={6500}>6.5 seconds (Relaxed)</option>
                <option value={9000}>9.0 seconds (Slow)</option>
              </select>
            </div>
          )}

          {activeCollection.mode === 'fixed' && (
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-2">
              <label className="typo-label text-amber-950 block">Locked Featured Image</label>
              <select
                value={activeCollection.fixedImageId || activeCollection.imageIds[0] || ''}
                onChange={(e) =>
                  handleSaveCollection({ ...activeCollection, fixedImageId: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-amber-300 bg-white typo-secondary text-slate-800"
              >
                {eligibleAssets.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.filename} ({a.category})
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Ordered Active Collection Items */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="typo-label text-slate-800">
                Active Collection Sequence ({activeCollection.imageIds.length})
              </label>
              <span className="typo-caption text-slate-500">
                {activeCollection.mode === 'random'
                  ? 'Currently showing shuffled non-repeating preview below'
                  : 'Use arrows to reorder sequence'}
              </span>
            </div>

            {resolvedPreview.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {activeCollection.imageIds.map((id, idx) => {
                  const asset = mediaLibrary.find((a) => a.id === id);
                  if (!asset) return null;
                  return (
                    <div key={`${id}-${idx}`} className="rounded-xl border border-slate-200 overflow-hidden bg-slate-50">
                      <div className="relative h-24">
                        <img
                          src={asset.url}
                          alt={asset.altText || asset.filename}
                          data-protected="true"
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/70 text-white text-[10px] font-bold">
                          #{idx + 1}
                        </span>
                      </div>
                      <div className="p-2 flex items-center justify-between gap-1 bg-white">
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => moveAsset(idx, -1)}
                            disabled={idx === 0}
                            className="p-1 rounded border border-slate-200 text-slate-600 disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowUp className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveAsset(idx, 1)}
                            disabled={idx === activeCollection.imageIds.length - 1}
                            className="p-1 rounded border border-slate-200 text-slate-600 disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowDown className="w-3 h-3" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleAssetInCollection(id)}
                          className="p-1 rounded text-red-600 hover:bg-red-50 cursor-pointer"
                          title="Remove from collection"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Add Images From Global Library */}
          <div className="space-y-2.5 pt-2 border-t border-slate-100">
            <label className="typo-label text-slate-800 block">
              Pick Additional Images from Global Media Library
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5 max-h-56 overflow-y-auto p-1">
              {eligibleAssets.map((asset) => {
                const included = activeCollection.imageIds.includes(asset.id);
                return (
                  <button
                    key={asset.id}
                    type="button"
                    onClick={() => toggleAssetInCollection(asset.id)}
                    className={`relative rounded-lg overflow-hidden border transition-all cursor-pointer text-left ${
                      included
                        ? 'border-[#005930] ring-2 ring-[#005930]/25'
                        : 'border-slate-200 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={asset.url}
                      alt={asset.altText || asset.filename}
                      data-protected="true"
                      className="w-full h-16 object-cover"
                    />
                    <div className="p-1 bg-white text-[10px] text-slate-700 truncate font-medium">
                      {asset.filename}
                    </div>
                    <span
                      className={`absolute top-1 right-1 w-5 h-5 rounded-full flex items-center justify-center text-white ${
                        included ? 'bg-[#005930]' : 'bg-black/50'
                      }`}
                    >
                      {included ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
