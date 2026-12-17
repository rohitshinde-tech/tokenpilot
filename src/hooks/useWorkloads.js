import { createContext, createElement, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { createEmptyWorkloadLine } from '../data/providers';
import {
  loadDraftsFromStorage,
  loadWorkloadsFromStorage,
  saveDraftsToStorage,
  saveWorkloadsToStorage,
} from '../utils/storage';
import { validateWorkloadLine } from '../utils/validation';

const WorkloadsContext = createContext(null);

function generateId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `wl-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function WorkloadsProvider({ children }) {
  const [workloads, setWorkloads] = useState([]);
  const [drafts, setDrafts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [storageError, setStorageError] = useState(null);
  const [lastSavedAt, setLastSavedAt] = useState(null);

  useEffect(() => {
    const loaded = loadWorkloadsFromStorage();
    const loadedDrafts = loadDraftsFromStorage();
    setWorkloads(loaded.workloads);
    setDrafts(loadedDrafts);
    setStorageError(loaded.error);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      saveDraftsToStorage(drafts);
    }
  }, [drafts, isLoading]);

  const persistWorkloads = useCallback((nextWorkloads) => {
    setWorkloads(nextWorkloads);
    const result = saveWorkloadsToStorage(nextWorkloads);
    if (!result.ok) {
      setStorageError(result.error);
      return false;
    }
    setStorageError(null);
    setLastSavedAt(new Date().toISOString());
    return true;
  }, []);

  const startNewDraft = useCallback(() => {
    const newDraft = {
      ...createEmptyWorkloadLine(generateId()),
      isNew: true,
    };
    setDrafts((prev) => [newDraft, ...prev]);
    return newDraft.id;
  }, []);

  const startEditingWorkload = useCallback((workload) => {
    setDrafts((prev) => {
      if (prev.some((draft) => draft.id === workload.id)) {
        return prev;
      }
      return [
        {
          id: workload.id,
          name: workload.name || '',
          provider: workload.provider,
          hostedProvider: workload.hostedProvider || '',
          modelTier: workload.modelTier,
          requestsPerMonth: String(workload.requestsPerMonth),
          avgInputTokens: String(workload.avgInputTokens),
          avgOutputTokens: String(workload.avgOutputTokens),
          taskType: workload.taskType,
          qualityRequirement: workload.qualityRequirement,
          repeatedPrefixPercent: String(workload.repeatedPrefixPercent),
          batchEligiblePercent: String(workload.batchEligiblePercent),
          isNew: false,
        },
        ...prev,
      ];
    });
  }, []);

  const updateDraft = useCallback((id, patch) => {
    setDrafts((prev) =>
      prev.map((draft) => {
        if (draft.id !== id) return draft;
        const next = { ...draft, ...patch };
        if (patch.provider && patch.provider !== 'hosted-open-weight') {
          next.hostedProvider = '';
        }
        return next;
      })
    );
  }, []);

  const cancelDraft = useCallback((id) => {
    setDrafts((prev) => prev.filter((draft) => draft.id !== id));
  }, []);

  const saveDraft = useCallback(
    (id) => {
      const target = drafts.find((draft) => draft.id === id);
      if (!target) {
        return { ok: false, errors: { _form: 'Draft workload line was not found.' } };
      }

      const validation = validateWorkloadLine(target);
      if (!validation.isValid || !validation.sanitized) {
        return { ok: false, errors: validation.errors };
      }

      const savedLine = validation.sanitized;
      const existsIndex = workloads.findIndex((item) => item.id === savedLine.id);
      const nextWorkloads =
        existsIndex >= 0
          ? workloads.map((item) => (item.id === savedLine.id ? savedLine : item))
          : [savedLine, ...workloads];

      persistWorkloads(nextWorkloads);
      setDrafts((prev) => prev.filter((draft) => draft.id !== id));

      return { ok: true, workload: savedLine };
    },
    [drafts, workloads, persistWorkloads]
  );

  const saveAllDrafts = useCallback(() => {
    if (drafts.length === 0) {
      persistWorkloads(workloads);
      return { ok: true, savedCount: workloads.length, errorsById: {} };
    }

    const errorsById = {};
    const sanitizedById = new Map();

    for (const draft of drafts) {
      const validation = validateWorkloadLine(draft);
      if (!validation.isValid || !validation.sanitized) {
        errorsById[draft.id] = validation.errors;
      } else {
        sanitizedById.set(draft.id, validation.sanitized);
      }
    }

    if (Object.keys(errorsById).length > 0) {
      return { ok: false, savedCount: 0, errorsById };
    }

    const updatedExisting = workloads.map((item) =>
      sanitizedById.has(item.id) ? sanitizedById.get(item.id) : item
    );

    const existingIds = new Set(workloads.map((item) => item.id));
    const newEntries = drafts
      .filter((draft) => !existingIds.has(draft.id))
      .map((draft) => sanitizedById.get(draft.id));

    const nextWorkloads = [...newEntries, ...updatedExisting];
    persistWorkloads(nextWorkloads);
    setDrafts([]);

    return { ok: true, savedCount: nextWorkloads.length, errorsById: {} };
  }, [drafts, workloads, persistWorkloads]);

  const removeWorkload = useCallback(
    (id) => {
      const nextWorkloads = workloads.filter((item) => item.id !== id);
      persistWorkloads(nextWorkloads);
      setDrafts((prev) => prev.filter((draft) => draft.id !== id));
    },
    [workloads, persistWorkloads]
  );

  const dismissStorageError = useCallback(() => {
    setStorageError(null);
  }, []);

  const totalMonthlyRequests = useMemo(
    () => workloads.reduce((sum, item) => sum + (Number(item.requestsPerMonth) || 0), 0),
    [workloads]
  );

  const value = useMemo(
    () => ({
      workloads,
      drafts,
      isLoading,
      storageError,
      lastSavedAt,
      workloadCount: workloads.length,
      totalMonthlyRequests,
      startNewDraft,
      startEditingWorkload,
      updateDraft,
      cancelDraft,
      saveDraft,
      saveAllDrafts,
      removeWorkload,
      dismissStorageError,
    }),
    [
      workloads,
      drafts,
      isLoading,
      storageError,
      lastSavedAt,
      totalMonthlyRequests,
      startNewDraft,
      startEditingWorkload,
      updateDraft,
      cancelDraft,
      saveDraft,
      saveAllDrafts,
      removeWorkload,
      dismissStorageError,
    ]
  );

  return createElement(WorkloadsContext.Provider, { value }, children);
}

export function useWorkloads() {
  const ctx = useContext(WorkloadsContext);
  if (!ctx) {
    throw new Error('useWorkloads must be used within a WorkloadsProvider.');
  }
  return ctx;
}
