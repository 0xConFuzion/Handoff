import { initialHistoryState, historyStore } from './history-state';
import { initialModelsState, modelsStore } from './models-state';
import { queueState } from './queue-state';
import { initialRunnerState, runnerStore } from './runner-state';
import { initialRunnersState, runnersStore } from './runners-state';
import { settingsState } from './settings-state';

/**
 * Clear every shared client store on logout before leaving the app shell.
 * The server only drops the HttpOnly session cookie; no cached queue, run,
 * history, model, or runner state should remain in this tab.
 */
export function resetClientStores(): void {
  queueState.filesByRunner.clear();
  queueState.activeRunnerId = 'default';
  queueState.loading = false;
  queueState.error = null;
  queueState.setActiveRunner('default');

  runnersStore.reset({
    ...initialRunnersState,
    runners: [],
    activeRunnerId: 'default',
    loaded: false,
    loading: false,
    error: null,
    busy: {},
  });
  try {
    localStorage.removeItem('hr-active-runner');
  } catch {
    /* ignore */
  }

  runnerStore.reset({
    ...initialRunnerState,
    run: null,
    logs: [],
    partialLines: {},
    tasks: [],
    taskOutputs: {},
    context: null,
    pendingApproval: null,
    pendingReview: null,
    toolEvent: null,
    busy: {},
    lastError: null,
  });

  historyStore.reset({
    ...initialHistoryState,
    runs: [],
    detail: null,
    detailRunId: null,
    itemLogs: {},
    itemLogsLoading: {},
    itemLogsError: {},
    lastError: null,
  });

  modelsStore.reset({
    ...initialModelsState,
    localModels: [],
    localDirs: [],
    sources: [],
    results: [],
    detail: null,
    download: {},
    downloads: [],
    modelPlugins: [],
    lastError: null,
  });

  settingsState.dirty = false;
}
