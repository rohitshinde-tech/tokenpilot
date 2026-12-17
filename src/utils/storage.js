import { validateWorkloadLine } from './validation.js';

const WORKLOADS_STORAGE_KEY = 'tokenpilot.workloads.v1';
const DRAFTS_STORAGE_KEY = 'tokenpilot.workloadDrafts.v1';

function getStorage() {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    return null;
  }
  return null;
}

/**
 * Loads saved workload lines from localStorage, safely handling missing or malformed data.
 */
export function loadWorkloadsFromStorage() {
  const storage = getStorage();
  if (!storage) {
    return {
      workloads: [],
      error: 'Browser localStorage is unavailable in this environment.',
    };
  }

  try {
    const raw = storage.getItem(WORKLOADS_STORAGE_KEY);
    if (!raw) {
      return { workloads: [], error: null };
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return {
        workloads: [],
        error: 'Stored workload data had an unexpected format and was ignored.',
      };
    }

    const validWorkloads = [];
    let skippedCount = 0;

    for (const item of parsed) {
      if (!item || typeof item !== 'object' || typeof item.id !== 'string' || !item.id) {
        skippedCount += 1;
        continue;
      }

      const result = validateWorkloadLine(item);
      if (result.isValid && result.sanitized) {
        validWorkloads.push({
          ...result.sanitized,
          updatedAt:
            typeof item.updatedAt === 'string'
              ? item.updatedAt
              : result.sanitized.updatedAt,
        });
      } else {
        skippedCount += 1;
      }
    }

    return {
      workloads: validWorkloads,
      error:
        skippedCount > 0
          ? `${skippedCount} malformed workload ${
              skippedCount === 1 ? 'entry was' : 'entries were'
            } skipped while loading saved data.`
          : null,
    };
  } catch {
    return {
      workloads: [],
      error: 'Saved workload data could not be parsed. Starting with an empty list.',
    };
  }
}

/**
 * Saves workload lines to localStorage.
 */
export function saveWorkloadsToStorage(workloads) {
  const storage = getStorage();
  if (!storage) {
    return {
      ok: false,
      error: 'Browser localStorage is unavailable. Changes apply to this session only.',
    };
  }

  try {
    storage.setItem(WORKLOADS_STORAGE_KEY, JSON.stringify(workloads));
    return { ok: true, error: null };
  } catch {
    return {
      ok: false,
      error: 'Could not save workloads to localStorage (storage quota or permissions error).',
    };
  }
}

/**
 * Loads in-progress unsaved draft lines so navigating between pages preserves user input.
 */
export function loadDraftsFromStorage() {
  const storage = getStorage();
  if (!storage) return [];

  try {
    const raw = storage.getItem(DRAFTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (draft) => draft && typeof draft === 'object' && typeof draft.id === 'string'
    );
  } catch {
    return [];
  }
}

/**
 * Persists in-progress draft lines to localStorage.
 */
export function saveDraftsToStorage(drafts) {
  const storage = getStorage();
  if (!storage) return;

  try {
    if (!drafts || drafts.length === 0) {
      storage.removeItem(DRAFTS_STORAGE_KEY);
    } else {
      storage.setItem(DRAFTS_STORAGE_KEY, JSON.stringify(drafts));
    }
  } catch {
    // Non-fatal: drafts remain in React memory even if storage write fails.
  }
}
