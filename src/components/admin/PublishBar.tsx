import React, { useState } from 'react';
import {
  Save,
  Eye,
  Rocket,
  Clock,
  EyeOff,
  History,
  CheckCircle2,
  RotateCcw,
  X,
  Database
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const PublishBar: React.FC = () => {
  const {
    publishState,
    saveDraftNow,
    publishCmsLive,
    scheduleCmsPublish,
    unpublishCmsSite,
    cmsSnapshots,
    restoreCmsSnapshot,
    setIsPreviewingDraft,
    setCurrentPage,
    supabaseConfig,
    syncAllCmsToSupabase,
    lastCloudSyncAt
  } = useApp();

  const [publishing, setPublishing] = useState(false);
  const [statusFeedback, setStatusFeedback] = useState<string | null>(null);
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);
  const [scheduleDatetime, setScheduleDatetime] = useState<string>(() => {
    const dt = new Date(Date.now() + 3600000);
    return dt.toISOString().slice(0, 16);
  });
  const [historyOpen, setHistoryOpen] = useState(false);

  const flash = (msg: string) => {
    setStatusFeedback(msg);
    setTimeout(() => setStatusFeedback(null), 3200);
  };

  const handlePublish = async () => {
    setPublishing(true);
    try {
      await publishCmsLive();
      flash('Published live to website and synchronized!');
    } finally {
      setPublishing(false);
    }
  };

  const handlePreviewDraft = () => {
    saveDraftNow();
    setIsPreviewingDraft(true);
    setCurrentPage('home');
  };

  return (
    <>
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg typo-caption font-semibold ${
              publishState.status === 'published' && !publishState.hasUnpublishedChanges
                ? 'bg-emerald-50 text-[#005930] border border-emerald-200'
                : publishState.status === 'unpublished'
                ? 'bg-red-50 text-red-700 border border-red-200'
                : publishState.status === 'scheduled'
                ? 'bg-blue-50 text-blue-700 border border-blue-200'
                : 'bg-amber-50 text-amber-800 border border-amber-200'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                publishState.status === 'published' && !publishState.hasUnpublishedChanges
                  ? 'bg-emerald-500'
                  : publishState.status === 'unpublished'
                  ? 'bg-red-500'
                  : publishState.status === 'scheduled'
                  ? 'bg-blue-500'
                  : 'bg-amber-500'
              }`}
            />
            {publishState.status === 'unpublished'
              ? 'Site Unpublished'
              : publishState.status === 'scheduled'
              ? `Scheduled: ${new Date(publishState.scheduledFor || '').toLocaleString()}`
              : publishState.hasUnpublishedChanges
              ? 'Unpublished Draft Changes'
              : 'Live & Synchronized'}
          </span>

          {supabaseConfig.isConnected && (
            <button
              type="button"
              onClick={async () => {
                const ok = await syncAllCmsToSupabase();
                flash(ok ? 'Synced CMS state to Supabase Cloud' : 'Saved locally (verify SQL table)');
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 typo-caption cursor-pointer"
              title={lastCloudSyncAt ? `Last synced ${new Date(lastCloudSyncAt).toLocaleTimeString()}` : 'Push CMS state to Supabase'}
            >
              <Database className="w-3.5 h-3.5 text-emerald-600" />
              <span>Cloud Sync</span>
            </button>
          )}

          {statusFeedback && (
            <span className="inline-flex items-center gap-1 text-emerald-700 typo-caption font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" /> {statusFeedback}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              saveDraftNow();
              flash('Draft saved locally');
            }}
            className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 typo-caption font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Draft</span>
          </button>

          <button
            type="button"
            onClick={handlePreviewDraft}
            className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 typo-caption font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-[#005930]" />
            <span>Preview Draft</span>
          </button>

          <button
            type="button"
            onClick={() => setScheduleModalOpen(true)}
            className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 typo-caption font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <Clock className="w-3.5 h-3.5 text-blue-600" />
            <span>Schedule</span>
          </button>

          {publishState.status !== 'unpublished' && (
            <button
              type="button"
              onClick={() => {
                unpublishCmsSite();
                flash('Public showcase paused (Unpublished)');
              }}
              className="px-3 py-1.5 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 typo-caption font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <EyeOff className="w-3.5 h-3.5" />
              <span>Unpublish</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setHistoryOpen(true)}
            className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 typo-caption font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <History className="w-3.5 h-3.5" />
            <span>History ({cmsSnapshots.length})</span>
          </button>

          <button
            type="button"
            disabled={publishing}
            onClick={handlePublish}
            className="px-4 py-1.5 rounded-lg bg-[#005930] hover:bg-emerald-900 text-white typo-caption font-semibold flex items-center gap-1.5 cursor-pointer shadow-xs disabled:opacity-60"
          >
            <Rocket className="w-3.5 h-3.5" />
            <span>{publishing ? 'Publishing...' : 'Publish Live'}</span>
          </button>
        </div>
      </div>

      {/* Schedule Publish Modal */}
      {scheduleModalOpen && (
        <div className="fixed inset-0 z-[100] bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="typo-card-title text-slate-900">Schedule Publication</h3>
              <button
                type="button"
                onClick={() => setScheduleModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="typo-secondary text-slate-600">
              Choose the date &amp; time when your current CMS draft should automatically go live.
            </p>
            <input
              type="datetime-local"
              value={scheduleDatetime}
              onChange={(e) => setScheduleDatetime(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 typo-secondary"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setScheduleModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 typo-btn cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  scheduleCmsPublish(new Date(scheduleDatetime).toISOString());
                  setScheduleModalOpen(false);
                  flash('Scheduled publication queued');
                }}
                className="px-4 py-2 rounded-xl bg-[#005930] text-white typo-btn cursor-pointer"
              >
                Confirm Schedule
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Version History & Restore Modal */}
      {historyOpen && (
        <div className="fixed inset-0 z-[100] bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[82vh] overflow-hidden flex flex-col shadow-2xl border border-slate-200">
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h3 className="typo-card-title text-slate-900">Published Version History</h3>
                <p className="typo-caption text-slate-500">Restore any earlier published snapshot into your draft</p>
              </div>
              <button
                type="button"
                onClick={() => setHistoryOpen(false)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 overflow-y-auto space-y-3">
              {cmsSnapshots.length === 0 ? (
                <p className="typo-secondary text-slate-500 text-center py-8">
                  No snapshots created yet. Click <strong>Publish Live</strong> to save your first milestone snapshot.
                </p>
              ) : (
                cmsSnapshots.map((snap) => (
                  <div
                    key={snap.id}
                    className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="typo-label text-slate-900">{snap.label}</div>
                      <div className="typo-caption text-slate-500">
                        {new Date(snap.timestamp).toLocaleString()} · 3-Mo ₦{snap.seedlingPrices.threeMonth.toLocaleString()} / 1-Yr ₦{snap.seedlingPrices.oneYear.toLocaleString()}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        restoreCmsSnapshot(snap.id);
                        setHistoryOpen(false);
                        flash('Restored snapshot to draft');
                      }}
                      className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-emerald-50 hover:border-emerald-300 text-slate-800 typo-caption font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5 text-[#005930]" />
                      <span>Restore</span>
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
