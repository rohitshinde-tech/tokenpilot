import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Check, Layers, Plus } from 'lucide-react';
import { AlertBanner } from '../components/common/AlertBanner';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { WorkloadCard } from '../components/workload/WorkloadCard';
import { WorkloadLineForm } from '../components/workload/WorkloadLineForm';
import { getProviderById } from '../data/providers';
import { useWorkloads } from '../hooks/useWorkloads';

export function Workloads() {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    workloads,
    drafts,
    isLoading,
    storageError,
    startNewDraft,
    startEditingWorkload,
    updateDraft,
    cancelDraft,
    saveDraft,
    saveAllDrafts,
    removeWorkload,
    dismissStorageError,
  } = useWorkloads();

  const [errorsById, setErrorsById] = useState({});
  const [statusBanner, setStatusBanner] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);

  // Support navigating directly to /workloads with intent to add a new line
  useEffect(() => {
    if (location.state?.openNewDraft) {
      startNewDraft();
      navigate(location.pathname, { replace: true, state: null });
    }
  }, [location.state, location.pathname, navigate, startNewDraft]);

  const newDrafts = drafts.filter((draft) => draft.isNew);
  const editingDraftById = new Map(
    drafts.filter((draft) => !draft.isNew).map((draft) => [draft.id, draft])
  );

  const handleFieldChange = (id, patch) => {
    updateDraft(id, patch);
    setStatusBanner(null);

    // Clear inline validation errors for changed fields immediately
    setErrorsById((prev) => {
      const existing = prev[id];
      if (!existing) return prev;
      const nextLineErrors = { ...existing };
      for (const key of Object.keys(patch)) {
        delete nextLineErrors[key];
      }
      if (patch.provider && patch.provider !== 'hosted-open-weight') {
        delete nextLineErrors.hostedProvider;
      }
      if (Object.keys(nextLineErrors).length === 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: nextLineErrors };
    });
  };

  const handleSaveSingle = (id) => {
    const result = saveDraft(id);
    if (!result.ok) {
      setErrorsById((prev) => ({ ...prev, [id]: result.errors }));
      setStatusBanner({
        tone: 'error',
        title: 'Cannot save workload line',
        message: 'Please fix the highlighted validation errors before saving.',
      });
      return;
    }

    setErrorsById((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
    setStatusBanner({
      tone: 'success',
      title: 'Workload line saved',
      message: 'Changes have been saved to your browser storage.',
    });
  };

  const handleSaveAll = () => {
    const result = saveAllDrafts();
    if (!result.ok) {
      setErrorsById(result.errorsById);
      const invalidCount = Object.keys(result.errorsById).length;
      setStatusBanner({
        tone: 'error',
        title: 'Validation errors found',
        message: `${invalidCount} open workload ${
          invalidCount === 1 ? 'line has' : 'lines have'
        } missing or invalid fields. Fix them before saving.`,
      });
      return;
    }

    setErrorsById({});
    setStatusBanner({
      tone: 'success',
      title: 'All workload lines saved',
      message: `${result.savedCount} workload ${
        result.savedCount === 1 ? 'line is' : 'lines are'
      } saved locally in your browser.`,
    });
  };

  const handleCancelDraft = (id) => {
    cancelDraft(id);
    setErrorsById((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  };

  const handleAddLine = () => {
    startNewDraft();
    setStatusBanner(null);
  };

  const handleConfirmDelete = () => {
    if (!pendingDelete) return;
    removeWorkload(pendingDelete.id);
    setErrorsById((prev) => {
      const copy = { ...prev };
      delete copy[pendingDelete.id];
      return copy;
    });
    setPendingDelete(null);
    setStatusBanner({
      tone: 'info',
      title: 'Workload line removed',
      message: 'The workload line has been deleted from your saved list.',
    });
  };

  const deleteDisplayName = pendingDelete
    ? pendingDelete.name ||
      `${pendingDelete.taskType || 'Workload'} (${
        getProviderById(pendingDelete.provider)?.name || pendingDelete.provider
      })`
    : '';

  const hasContent = workloads.length > 0 || drafts.length > 0;

  return (
    <div className="space-y-6">
      {/* Page action header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            LLM workloads
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Add each AI feature or pipeline separately. All fields are saved locally in your
            browser.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Button variant="secondary" onClick={handleAddLine}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add workload line
          </Button>
          {hasContent && (
            <Button variant="primary" onClick={handleSaveAll}>
              <Check className="h-4 w-4" aria-hidden="true" />
              Save all workload lines
            </Button>
          )}
        </div>
      </div>

      {storageError && (
        <AlertBanner
          tone="error"
          title="Storage notice"
          message={storageError}
          onDismiss={dismissStorageError}
        />
      )}

      {statusBanner && (
        <AlertBanner
          tone={statusBanner.tone}
          title={statusBanner.title}
          message={statusBanner.message}
          onDismiss={() => setStatusBanner(null)}
        />
      )}

      {isLoading ? (
        <Card className="p-8 text-center">
          <p className="text-sm text-slate-500">Loading your workloads…</p>
        </Card>
      ) : !hasContent ? (
        <Card className="p-8 sm:p-10 text-center border-dashed">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700 border border-blue-100">
            <Layers className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-base font-semibold text-slate-900">
            No workload lines defined
          </h2>
          <p className="mt-1.5 max-w-md mx-auto text-sm text-slate-600">
            Create one workload line per AI use case—for example, customer support chat,
            document extraction, or internal code generation.
          </p>
          <div className="mt-6">
            <Button variant="primary" onClick={handleAddLine}>
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add workload line
            </Button>
          </div>
        </Card>
      ) : (
        <div className="space-y-6">
          {/* Unsaved new workload drafts */}
          {newDrafts.length > 0 && (
            <section aria-label="New workload drafts" className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  In-progress workload lines ({newDrafts.length})
                </h2>
              </div>
              {newDrafts.map((draft, idx) => (
                <WorkloadLineForm
                  key={draft.id}
                  draft={draft}
                  errors={errorsById[draft.id]}
                  indexLabel={`Draft ${newDrafts.length - idx}`}
                  onChange={handleFieldChange}
                  onSave={handleSaveSingle}
                  onCancel={handleCancelDraft}
                />
              ))}
            </section>
          )}

          {/* Saved workload lines (or inline edit form if currently editing) */}
          {workloads.length > 0 && (
            <section aria-label="Saved workload lines" className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Saved workload lines ({workloads.length})
                </h2>
              </div>

              {workloads.map((workload) => {
                const editingDraft = editingDraftById.get(workload.id);
                if (editingDraft) {
                  return (
                    <WorkloadLineForm
                      key={workload.id}
                      draft={editingDraft}
                      errors={errorsById[workload.id]}
                      indexLabel="Editing"
                      onChange={handleFieldChange}
                      onSave={handleSaveSingle}
                      onCancel={handleCancelDraft}
                      onRequestRemove={() => setPendingDelete(workload)}
                    />
                  );
                }

                return (
                  <WorkloadCard
                    key={workload.id}
                    workload={workload}
                    onEdit={startEditingWorkload}
                    onRemove={setPendingDelete}
                  />
                );
              })}
            </section>
          )}
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(pendingDelete)}
        title="Remove workload line?"
        description={`Are you sure you want to remove "${deleteDisplayName}"? This action cannot be undone.`}
        confirmLabel="Remove workload"
        cancelLabel="Keep workload"
        onConfirm={handleConfirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}
