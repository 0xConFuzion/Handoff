export const formatBytes = (bytes: unknown) => {
  const number = Number(bytes) || 0;
  if (number < 1024) return number + ' B';
  if (number < 1048576) return (number / 1024).toFixed(1) + ' KB';
  if (number < 1073741824) return (number / 1048576).toFixed(1) + ' MB';
  if (number < 1099511627776) return (number / 1073741824).toFixed(1) + ' GB';
  return (number / 1099511627776).toFixed(1) + ' TB';
};

export const relativeTime = (iso?: string | null) => {
  if (!iso) return '—';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '—';
  const seconds = (Date.now() - date.getTime()) / 1000;
  if (seconds < 45) return 'just now';
  if (seconds < 3600) return Math.max(1, Math.round(seconds / 60)) + 'm ago';
  if (seconds < 86400) return Math.round(seconds / 3600) + 'h ago';
  if (seconds < 604800) return Math.round(seconds / 86400) + 'd ago';
  const options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
  if (date.getFullYear() !== new Date().getFullYear()) options.year = 'numeric';
  return date.toLocaleDateString(undefined, options);
};

export const runDate = (iso?: string | null) => {
  if (!iso) return '—';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
};

export const basename = (path?: string | null) => {
  if (!path) return '';
  return String(path).split('/').pop() || '';
};

export const shellQuote = (value: unknown) => "'" + String(value).replace(/'/g, "'\\''") + "'";

export const formatDuration = (ms: number | string | null | undefined) => {
  if (ms == null || Number.isNaN(Number(ms))) return '—';
  const total = Math.max(0, Math.round(Number(ms) / 1000));
  if (total < 60) return total + 's';
  const minutes = Math.floor(total / 60);
  if (minutes < 60) return minutes + 'm ' + (total % 60) + 's';
  return Math.floor(minutes / 60) + 'h ' + (total % 60) + 'm';
};

export const formatTokenCount = (value: unknown) => {
  const count = Math.max(0, Math.round(Number(value)));
  if (count >= 1_000_000) return (count / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'm';
  if (count >= 1_000) return (count / 1_000).toFixed(1).replace(/\.0$/, '') + 'k';
  return String(count);
};

export const formatElapsed = (ms: number | null | undefined) => {
  if (ms == null || !Number.isFinite(Number(ms))) return '00:00';
  const total = Math.floor(Math.max(0, Number(ms)) / 1000);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  return (
    (hours ? String(hours).padStart(2, '0') + ':' : '') +
    String(minutes).padStart(2, '0') +
    ':' +
    String(seconds).padStart(2, '0')
  );
};
