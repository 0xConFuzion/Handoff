// Apply the saved/system theme before rendering so the first paint matches.
(function initTheme() {
  try {
    const stored = localStorage.getItem('theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = stored || (prefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
  } catch {
    /* ignore */
  }
})();

import './styles/tokens.css';
import './styles/global.css';
import './app-shell';
import './components/side-nav';
import './components/modal-dialog';
import './components/toast-notif';
// Panels (queue/runner/history/models/performance/settings) are lazy-loaded
// by app-shell via dynamic import() on first navigation to their tab, so the
// initial bundle only carries the shell.
import { appEvents } from './services/sse';
import { installDiagnostics } from './services/diagnostics';
import { bindRunnerEvents } from './state/runner-state';
import { bindHistoryEvents } from './state/history-state';
import { bindModelsEvents } from './state/models-state';

installDiagnostics();
bindRunnerEvents(appEvents);
bindHistoryEvents(appEvents);
bindModelsEvents(appEvents);
appEvents.connect();
