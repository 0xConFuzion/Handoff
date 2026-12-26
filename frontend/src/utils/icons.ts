import { unsafeSVG } from 'lit/directives/unsafe-svg.js';

/**
 * Render a 24x24 stroke icon by name from a panel-local glyph map
 * (path markup per icon name). Unknown names render an empty frame,
 * matching the previous per-panel helpers.
 */
export function svgIcon(name: string, glyphs: Record<string, string>) {
  return unsafeSVG(
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (glyphs[name] || '') +
      '</svg>'
  );
}
