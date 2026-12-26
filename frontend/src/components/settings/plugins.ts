import { html, nothing } from 'lit';
import type { TemplateResult } from 'lit';
import type { SettingsPanel } from '../settings-panel';
import { icon } from './icons';
import type { PluginConfigField, PluginDescriptor } from '../../types/api';

export type PluginKindSpec = {
  kind: string;
  root: string;
  heading: string;
  description: string;
  label: string;
  singular: string;
  icon: string;
  empty: string;
};

export const PLUGIN_KINDS: PluginKindSpec[] = [
  {
    kind: 'provider',
    root: 'pluginProviders',
    heading: 'Providers',
    description: 'Choose how handoffs reach a model. Built-in providers are locked on.',
    label: 'providers',
    singular: 'provider',
    icon: 'server',
    empty: 'No providers installed.',
  },
  {
    kind: 'model_source',
    root: 'pluginModelSources',
    heading: 'Model sources',
    description: 'Where the Models tab browses and downloads GGUF files from.',
    label: 'model sources',
    singular: 'model source',
    icon: 'download',
    empty: 'No model sources installed.',
  },
  {
    kind: 'importer',
    root: 'pluginImporters',
    heading: 'Importers',
    description: 'Turn documents into individual queue items. File writes and queue order stay core-owned.',
    label: 'importers',
    singular: 'importer',
    icon: 'file',
    empty: 'No importers installed.',
  },
  {
    kind: 'workflow',
    root: 'pluginWorkflows',
    heading: 'Workflows',
    description: 'Hooks that run before or after each handoff. Queue order stays core-owned.',
    label: 'workflows',
    singular: 'workflow',
    icon: 'refresh',
    empty: 'No workflows installed.',
  },
  {
    kind: 'service',
    root: 'pluginServices',
    heading: 'Services',
    description:
      'Background workers that keep running beside the app, such as the watchdog. Their options only appear while enabled.',
    label: 'services',
    singular: 'service',
    icon: 'monitor',
    empty: 'No services installed.',
  },
];

export function renderPluginField(host: SettingsPanel, pluginId: string, field: PluginConfigField, descriptor: PluginDescriptor) {
  const key = field.key;
  const draft = host.pluginDrafts[pluginId] || {};
  const config = descriptor.config || {};
  const value = draft[key];
  const hint = field.description
    ? html`<button
        type="button"
        class="info-dot"
        data-hint=${field.description}
        title=${field.description}
        aria-label=${'About ' + (field.label || key)}
      >i</button>`
    : nothing;
  const label = html`<span>${field.label || key}${field.optional ? html` <em>optional</em>` : nothing}${hint}</span>`;
  if (field.type === 'switch') {
    return html`
      <div class="switch-row compact">
        <div>
          <strong>${field.label || key}${hint}</strong>
        </div>
        <label class="switch">
          <input
            type="checkbox"
            data-plugin-field=${key}
            .checked=${Boolean(value)}
            aria-label=${field.label || key}
            @change=${(e: Event) =>
              host._setPluginDraft(pluginId, key, (e.target as HTMLInputElement).checked)}
          >
          <span></span>
        </label>
      </div>
    `;
  }
  if (field.type === 'secret_textarea') {
    const placeholder = config[key + '__set']
      ? 'Saved secret — leave blank to keep'
      : 'Optional secret';
    return html`
      <label class="field">
        ${label}
        <textarea
          data-plugin-field=${key}
          rows="3"
          placeholder=${placeholder}
          spellcheck="false"
          .value=${String(value ?? '')}
          @input=${(e: Event) =>
            host._setPluginDraft(pluginId, key, (e.target as HTMLTextAreaElement).value)}
        ></textarea>
      </label>
    `;
  }
  if (field.type === 'textarea') {
    return html`
      <label class="field">
        ${label}
        <textarea
          data-plugin-field=${key}
          rows="3"
          spellcheck="false"
          .value=${String(value ?? '')}
          @input=${(e: Event) =>
            host._setPluginDraft(pluginId, key, (e.target as HTMLTextAreaElement).value)}
        ></textarea>
      </label>
    `;
  }
  if (field.type === 'select') {
    return html`
      <label class="field">
        ${label}
        <select
          data-plugin-field=${key}
          @change=${(e: Event) =>
            host._setPluginDraft(pluginId, key, (e.target as HTMLSelectElement).value)}
        >
          ${(field.options || []).map(
            (option) =>
              html`<option
                value=${option.value}
                .selected=${String(option.value) === String(value ?? '')}
              >${option.label}</option>`
          )}
        </select>
      </label>
    `;
  }
  const type = field.type === 'secret' ? 'password' : field.type === 'number' ? 'number' : 'text';
  const placeholder =
    field.type === 'secret'
      ? config[key + '__set']
        ? 'Saved secret — leave blank to keep'
        : 'Optional secret'
      : '';
  const inputValue = field.type === 'secret' ? '' : String(value ?? '');
  return html`
    <label class="field">
      ${label}
      <input
        type=${type}
        data-plugin-field=${key}
        .value=${inputValue}
        placeholder=${placeholder}
        spellcheck="false"
        @input=${(e: Event) =>
          host._setPluginDraft(pluginId, key, (e.target as HTMLInputElement).value)}
      >
    </label>
  `;
}

export function renderPluginConfigInner(host: SettingsPanel, descriptor: PluginDescriptor) {
  const pluginId = descriptor.id;
  const busyTest = host._busy(`plugin:${pluginId}:test`);
  const busySave = host._busy(`plugin:${pluginId}:save`);
  const probe = host.pluginProbeLines[pluginId];
  return html`
    <div class="plugin-config-form">
      ${(descriptor.config_schema || []).map((field) => renderPluginField(host, pluginId, field, descriptor))}
    </div>
    <div class="inline-actions">
      ${(descriptor.config_actions || []).map((action) => {
        const busy = host._busy(`plugin:${pluginId}:action:${action.id}`);
        return html`
          <button
            class="btn btn-secondary btn-small"
            type="button"
            data-plugin-action=${action.id}
            ?disabled=${busy}
            @click=${() => host._runPluginAction(pluginId, action.id)}
          >${busy ? 'Sending…' : action.label || action.id}</button>
        `;
      })}
      <button
        class="btn btn-secondary btn-small"
        type="button"
        data-plugin-test
        ?disabled=${busyTest || busySave}
        @click=${() => host._testPlugin(pluginId)}
      >${busyTest ? 'Testing…' : 'Test connection'}</button>
      <span class="spacer"></span>
      <button
        class="btn btn-secondary btn-small"
        type="button"
        data-plugin-collapse
        @click=${() => host._collapsePluginConfig(pluginId)}
      >Cancel</button>
      <button
        class="btn btn-primary btn-small"
        type="button"
        data-plugin-save
        ?disabled=${busySave}
        @click=${() => host._savePluginConfig(pluginId)}
      >${busySave ? 'Saving…' : 'Save plugin settings'}</button>
    </div>
    <p
      class="hint plugin-probe ${probe && !probe.ok ? 'is-error' : ''}"
      ?hidden=${!probe}
      data-plugin-probe
    >${probe ? probe.text : ''}</p>
  `;
}

export function renderPluginRow(host: SettingsPanel, descriptor: PluginDescriptor) {
  const isService = descriptor.kind === 'service';
  const isModelSource = descriptor.kind === 'model_source';
  const isToolSource = descriptor.kind === 'tool_source';
  const kindLabel =
    descriptor.kind === 'workflow'
      ? 'Workflow'
      : descriptor.kind === 'importer'
      ? 'Importer'
      : isService
      ? 'Service'
      : isModelSource
      ? 'Model source'
      : isToolSource
      ? 'MCP'
      : 'Provider';
  const kindIcon =
    descriptor.kind === 'workflow'
      ? 'refresh'
      : descriptor.kind === 'importer'
      ? 'file'
      : isService
      ? 'monitor'
      : isModelSource
      ? 'download'
      : isToolSource
      ? 'terminal'
      : 'server';
  const badges = [
    descriptor.builtin ? 'Built-in' : descriptor.bundled ? 'Bundled' : 'Installed',
    kindLabel,
    'v' + (descriptor.version || '?'),
  ];
  if (!descriptor.healthy) badges.push('Error');
  else if (!descriptor.enabled) badges.push('Disabled');
  const configurable =
    !descriptor.builtin &&
    !!descriptor.config_schema &&
    descriptor.config_schema.length > 0 &&
    descriptor.id !== 'opencode';
  const canConfigureWhileDisabled = descriptor.kind === 'tool_source';
  const showConfig = configurable && (descriptor.enabled || canConfigureWhileDisabled);
  const open = showConfig && Boolean(host.openPluginPanels[descriptor.id]);
  let statusLine: TemplateResult | typeof nothing = nothing;
  if (isService && descriptor.enabled && descriptor.id === 'command-review') {
    statusLine = host._commandReviewStatusLine(descriptor.status);
  } else if (isService && descriptor.enabled) {
    statusLine = host._serviceStatusLine(descriptor.status);
  } else if (isToolSource) {
    statusLine = host._toolSourceStatusLine(descriptor.status);
  }
  const probeLine = isToolSource ? host._probeStatusLine(descriptor.last_probe) : nothing;
  return html`
    <div
      class="plugin-row ${descriptor.healthy ? '' : 'is-error'} ${descriptor.enabled ? '' : 'is-disabled'}"
      data-plugin-row=${descriptor.id}
    >
      <div class="plugin-head">
        <span class="plugin-icon" aria-hidden="true">${icon(kindIcon)}</span>
        <div class="plugin-main">
          <div class="plugin-name-row">
            <strong>${descriptor.name}</strong>
            ${badges.map(
              (badge) =>
                html`<span
                  class="plugin-badge ${badge === 'Error' ? 'is-error' : badge === 'Disabled' ? 'is-muted' : ''}"
                >${badge}</span>`
            )}
          </div>
          <p>${descriptor.description || ''}</p>
          ${!descriptor.healthy && descriptor.error
            ? html`<p class="plugin-error">${icon('alert')}<span>${descriptor.error}</span></p>`
            : nothing}
          ${statusLine}
          ${probeLine}
          ${descriptor.id === 'opencode'
            ? html`<button class="link-btn" type="button" data-plugin-settings="1" @click=${host._opencodePluginSettings}>Configure in Settings</button>`
            : nothing}
        </div>
        <div class="plugin-actions">
          ${isModelSource
            ? html`<button
                class="btn btn-small btn-secondary"
                type="button"
                data-model-browse=${descriptor.id}
                ?disabled=${!descriptor.enabled}
                @click=${host._browseModels}
              >Browse</button>`
            : nothing}
          ${configurable && showConfig
            ? html`<button
                class="btn btn-small btn-secondary"
                type="button"
                data-plugin-expand=${descriptor.id}
                aria-expanded=${open ? 'true' : 'false'}
                @click=${() => host._togglePluginPanel(descriptor.id)}
              >${open ? 'Close' : 'Configure'}</button>`
            : nothing}
          ${!descriptor.builtin
            ? html`<label class="switch" title="Enable plugin">
                <input
                  type="checkbox"
                  data-plugin-toggle=${descriptor.id}
                  .checked=${descriptor.enabled}
                  aria-label=${'Enable ' + descriptor.name}
                  @change=${(e: Event) => {
                    const input = e.target as HTMLInputElement;
                    host._togglePlugin(descriptor.id, input.checked, input);
                  }}
                >
                <span></span>
              </label>`
            : nothing}
        </div>
      </div>
      ${configurable
        ? html`<div class="plugin-config" data-plugin-config-panel=${descriptor.id} ?hidden=${!open}>
            ${open ? renderPluginConfigInner(host, descriptor) : nothing}
          </div>`
        : nothing}
    </div>
  `;
}

export function renderPluginErrorBanner(host: SettingsPanel, plugins: PluginDescriptor[], id = 'pluginErrors') {
  const failed = plugins.filter((plugin) => !plugin.healthy);
  return html`
    <div class="app-error" id=${id} ?hidden=${failed.length === 0}>
      ${icon('alert')}
      <span id=${id + 'Text'}>
        ${failed.map(
          (plugin, index) =>
            html`${index > 0 ? ' ' : ''}<button
              class="link-btn"
              type="button"
              data-plugin-goto=${plugin.id}
              @click=${() => host._gotoPlugin(plugin.id)}
            >${plugin.id}${plugin.error ? ': ' + plugin.error : ''}</button>`
        )}
      </span>
    </div>
  `;
}

export function renderPluginsSection(host: SettingsPanel) {
  const plugins = (host.pluginList || []).filter((plugin) => plugin.kind !== 'tool_source');
  const collapseTitle = host.pluginsCollapsed
    ? 'Expand plugins settings'
    : 'Collapse plugins settings';
  return html`
    <settings-section class="card settings-card" id="settings-plugins">
      <div class="card-head">
        <div>
          <h2>Plugins</h2>
          <p class="muted">Enable, configure, and inspect extensions.</p>
        </div>
        <button
          class="icon-btn"
          id="pluginsCollapseBtn"
          type="button"
          aria-expanded=${!host.pluginsCollapsed}
          aria-controls="pluginsBody"
          aria-label=${collapseTitle}
          title=${collapseTitle}
          @click=${host._togglePluginsCollapsed}
        >${icon(host.pluginsCollapsed ? 'chevronDown' : 'chevronUp')}</button>
      </div>

      <div id="pluginsBody" ?hidden=${host.pluginsCollapsed}>
        ${renderPluginErrorBanner(host, plugins)}

        ${PLUGIN_KINDS.map((spec) => {
          const items = plugins.filter((plugin) => plugin.kind === spec.kind);
          return html`
            <section class="card plugins-card">
              <div class="card-head">
                <div>
                  <h2>${spec.heading}</h2>
                  <p class="muted">${spec.description}</p>
                </div>
              </div>
              <div class="plugin-list" id=${spec.root}>
                ${items.length
                  ? items.map((plugin) => renderPluginRow(host, plugin))
                  : html`<div class="empty compact"><p>${spec.empty}</p></div>`}
              </div>
            </section>
          `;
        })}

        <div class="card-foot">
          <button
            class="btn btn-small btn-secondary"
            id="pluginsFolderBtn"
            type="button"
            @click=${host._copyPluginsFolder}
          >${icon('folder')}Plugins folder</button>
          <button
            class="btn btn-small btn-secondary"
            id="pluginsReloadBtn"
            type="button"
            ?disabled=${host._busy('pluginsReload')}
            @click=${host._reloadPlugins}
          >${icon('refresh')}Reload plugins</button>
        </div>
        <p class="hint plugins-hint">
          Drop a plugin folder into <code>plugins/</code> with a <code>plugin.json</code> manifest,
          then press Reload. Plugins are trusted local Python code.
        </p>
      </div>
    </settings-section>
  `;
}

export function renderMcpsSection(host: SettingsPanel) {
  const plugins = (host.pluginList || []).filter((plugin) => plugin.kind === 'tool_source');
  return html`
    <settings-section class="card settings-card" id="settings-mcps">
      <div class="card-head">
        <div>
          <h2>MCPs</h2>
          <p class="muted">
            MCP servers that add tools to the local agent loop (llama.cpp and Local API engines).
          </p>
        </div>
      </div>

      ${renderPluginErrorBanner(host, plugins, 'mcpErrors')}
      <div class="plugin-list" id="pluginToolSources">
        ${plugins.length
          ? plugins.map((plugin) => renderPluginRow(host, plugin))
          : html`<div class="empty compact"><p>No MCP servers installed.</p></div>`}
      </div>

      <div class="card-foot">
        <button
          class="btn btn-small btn-secondary"
          id="mcpsFolderBtn"
          type="button"
          @click=${host._copyPluginsFolder}
        >${icon('folder')}Plugins folder</button>
        <button
          class="btn btn-small btn-secondary"
          id="mcpsReloadBtn"
          type="button"
          ?disabled=${host._busy('pluginsReload')}
          @click=${host._reloadPlugins}
        >${icon('refresh')}Reload plugins</button>
      </div>
      <p class="hint plugins-hint">
        Drop an MCP plugin folder into <code>plugins/</code> with a <code>plugin.json</code>
        manifest, then press Reload. Plugins are trusted local Python code.
      </p>
    </settings-section>
  `;
}

