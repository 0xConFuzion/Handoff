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
import './components/performance-panel';
import './components/queue-panel';
import './components/queue-row';
import './components/runner-panel';
import './components/terminal-view';
import './components/history-panel';
import './components/history-card';
import './components/models-panel';
import './components/model-card';
import './components/settings-panel';
import './components/settings-section';
import './components/modal-dialog';
import './components/toast-notif';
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
