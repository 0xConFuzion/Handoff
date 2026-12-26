import { html, nothing } from 'lit';
import type { TemplateResult } from 'lit';
import type { SettingsPanel } from '../settings-panel';
import { icon } from './icons';
import type { EngineOption, SelectOption } from './types';
import { basename, formatBytes } from '../../utils/format';

export function renderEngineSection(host: SettingsPanel, engines: EngineOption[], resolved: { engine: string; usable: boolean }) {
  const profiles = host.modelProfiles?.profiles || {};
  const selectedOption = engines.find((option) => option.id === resolved.engine);
  const description = selectedOption ? selectedOption.description : '';
  const collapseTitle = host.engineCollapsed ? 'Expand engine settings' : 'Collapse engine settings';
  return html`
    <settings-section class="card settings-card" id="settings-engine">
      <div class="card-head">
        <div>
          <h2>Execution engine</h2>
          <p class="muted">Choose how each handoff reaches a model.</p>
        </div>
        <button
          class="icon-btn"
          id="engineCollapseBtn"
          type="button"
          aria-expanded=${!host.engineCollapsed}
          aria-controls="engineBody"
          aria-label=${collapseTitle}
          title=${collapseTitle}
          @click=${host._toggleEngineCollapsed}
        >${icon(host.engineCollapsed ? 'chevronDown' : 'chevronUp')}</button>
      </div>

      <input type="hidden" id="engineInput" name="engine" .value=${host._val('engine') || 'opencode'}>
      <div class="engine-layout" id="engineBody" ?hidden=${host.engineCollapsed}>
        <div class="field-row model-profile-row">
          <label class="field">
            <span>Model profile <em>optional, per machine</em></span>
            <select id="modelProfileSelect" aria-label="Model profile" @change=${host._onProfileChange}>
              <option value="" .selected=${!host.selectedProfile}>Custom / saved settings</option>
              ${Object.entries(profiles).map(
                ([id, profile]) =>
                  html`<option value=${id} .selected=${host.selectedProfile === id}>${
                    profile.label && profile.label !== id ? `${profile.label} · ${id}` : id
                  }</option>`
              )}
            </select>
          </label>
          <button
            class="btn btn-secondary btn-small field-button"
            id="modelProfileReload"
            type="button"
            @click=${host._reloadProfiles}
          >Reload profiles</button>
          <button
            class="btn btn-secondary btn-small field-button"
            id="modelProfileSave"
            type="button"
            @click=${host._openProfileSaveModal}
          >Save current as profile</button>
        </div>
        <div class="field-row model-profile-actions">
          <button
            class="btn btn-secondary btn-small field-button"
            id="modelProfileUpdate"
            type="button"
            ?disabled=${host._busy('profileUpdate')}
            @click=${host._updateProfile}
          >${host._busy('profileUpdate') ? 'Updating...' : 'Update'}</button>
          <button
            class="btn btn-danger btn-small field-button"
            id="modelProfileDelete"
            type="button"
            ?disabled=${host._busy('profileDelete')}
            @click=${host._deleteProfile}
          >${host._busy('profileDelete') ? 'Deleting...' : 'Delete'}</button>
        </div>
        <p class="hint" id="modelProfileHint">${host._profileHint()}</p>

        <div class="engine-picker" id="enginePicker" role="tablist" aria-label="Execution engine">
          ${engines.map(
            (option) => html`
              <button
                class="engine-option ${resolved.engine === option.id ? 'is-selected' : ''}"
                type="button"
                data-engine=${option.id}
                aria-pressed=${resolved.engine === option.id ? 'true' : 'false'}
                ?disabled=${option.disabled}
                title=${option.title || ''}
                @click=${() => host._selectEngine(option.id)}
              >
                <span class="engine-option-icon">${icon(option.icon)}</span>
                <strong>${option.label}</strong>
                <small>${option.description}</small>
              </button>
            `
          )}
        </div>

        <div class="engine-panels">
          <p class="engine-description" id="engineDescription">${description}</p>
          <div class="safety-note is-warning" id="engineUnavailableNote" ?hidden=${resolved.usable}>
            ${resolved.usable
              ? ''
              : `The saved engine “${host._val('engine')}” is unavailable. Pick another engine before running.`}
          </div>
          ${renderPreviewPanel(host, resolved.engine !== 'preview')}
          ${renderOpenCodePanel(host, resolved.engine !== 'opencode')}
          ${renderCliPanel(host, resolved.engine !== 'cli')}
          ${renderApiPanel(host, resolved.engine !== 'api')}
          ${renderLocalPanel(host, resolved.engine !== 'local')}
          ${engines
            .filter((option) => option.plugin)
            .map((option) => renderPluginProviderPanel(host, option, resolved.engine !== option.id))}
        </div>
        <datalist id="opencodeModels">
          ${host.opencodeModels.map((model: any) => html`<option value=${model.id}></option>`)}
        </datalist>
        <datalist id="apiModels">
          ${host.apiModels.map(
            (model: any) => html`<option value=${model.id}>${model.name || model.id}</option>`
          )}
        </datalist>
        <datalist id="ggufModels">
          ${host.ggufModels.map(
            (model: any) =>
              html`<option value=${model.path}>${`${model.name} · ${formatBytes(model.size)}`}</option>`
          )}
        </datalist>
      </div>
    </settings-section>
  `;
}

export function renderPreviewPanel(host: SettingsPanel, hidden: boolean) {
  return html`
    <div class="engine-panel" data-engine-panel="preview" ?hidden=${hidden}>
      <div class="note">
        Preview reads each handoff file and streams it to the Runner. No model, shell command,
        or filesystem write is performed. This is the safest queue smoke test.
      </div>
    </div>
  `;
}

export function renderOpenCodePanel(host: SettingsPanel, hidden: boolean) {
  let authText: string;
  if (host.opencodeLoading) authText = 'Checking your OpenCode Go models…';
  else if (host.opencodeError) authText = host.opencodeError;
  else if (host.opencodeAuth.length) {
    authText =
      'Signed in · ' +
      host.opencodeAuth.join(' · ') +
      (host.opencodeModels.length ? '' : ' — no opencode-go models on this account.');
  } else {
    authText = 'No OpenCode credentials found. Run “opencode auth login” in a terminal.';
  }
  const chips: TemplateResult[] = [];
  if (host.opencodeModels.length) {
    chips.push(
      html`<span class="chip"><span class="dot"></span>opencode-go · ${host.opencodeModels.length}</span>`
    );
  }
  const others = Math.max(0, (host.opencodeTotal || 0) - host.opencodeModels.length);
  if (others) chips.push(html`<span class="chip is-muted">${others} other models</span>`);
  const modelMeta = host.opencodeModels.length ? `${host.opencodeModels.length} Go models` : '';
  return html`
    <div class="engine-panel" data-engine-panel="opencode" ?hidden=${hidden}>
      <div class="field-row">
        ${host._renderField('opencode_binary', 'opencode binary', {
          placeholder: 'opencode',
          spellcheck: false,
        })}
        <button
          class="btn btn-secondary btn-small field-button"
          id="opencodeRefresh"
          type="button"
          ?disabled=${host._busy('opencodeRefresh')}
          @click=${host._refreshOpenCode}
        >${host._busy('opencodeRefresh') ? 'Refreshing…' : 'Refresh models'}</button>
      </div>
      ${host._renderField(
        'opencode_model',
        html`Go model${modelMeta ? html` <em>${modelMeta}</em>` : nothing}`,
        {
          list: 'opencodeModels',
          placeholder: 'opencode-go/deepseek-v4-pro',
          spellcheck: false,
        }
      )}
      <div class="chips" id="opencodeProviders">${chips}</div>
      ${host._renderField('opencode_agent', 'Agent', {
        optional: 'optional',
        placeholder: 'build',
        spellcheck: false,
      })}
      ${host._renderField('opencode_plan_agent', 'Plan agent', {
        optional: 'used for plan-then-code',
        placeholder: 'plan',
        spellcheck: false,
        planOnly: true,
      })}
      ${host._renderField('opencode_plan_model', 'Plan model', {
        optional: 'optional, plan-then-code',
        list: 'opencodeModels',
        placeholder: 'Defaults to the Go model',
        spellcheck: false,
        planOnly: true,
      })}
      ${host._renderSwitch(
        'opencode_auto',
        'Auto-approve tool actions',
        html`Passes <code>--auto</code>. Only use on handoffs you trust.`,
        { autoConfirm: true }
      )}
      <div class="safety-note is-warning" id="autoSafetyNote" ?hidden=${!host._checked('opencode_auto')}>
        ${icon('alert')}<span>Auto-approve is on. The agent can change files without asking.</span>
      </div>
      ${host._renderSwitch(
        'opencode_attach_file',
        'Attach file instead of inlining',
        'Better for long handoffs; the model is told to read the attachment.'
      )}
      ${host._renderSwitch(
        'opencode_thinking',
        'Show thinking blocks',
        html`Passes <code>--thinking</code> so model reasoning blocks appear in the output.`
      )}
      ${host._renderSwitch(
        'opencode_live_output',
        'Stream output in a terminal',
        'Uses a pseudo-terminal so the OpenCode CLI flushes progress live.'
      )}
      <div class="note" id="opencodeAuth">${authText}</div>
    </div>
  `;
}

export function renderCliPanel(host: SettingsPanel, hidden: boolean) {
  const presets: { label: string; command: string }[] = [
    { label: 'Preview (cat)', command: 'cat {file}' },
  ];
  for (const cli of host.detected || []) {
    presets.push({ label: String(cli.label ?? ''), command: String(cli.preset ?? '') });
  }
  return html`
    <div class="engine-panel" data-engine-panel="cli" ?hidden=${hidden}>
      <label class="field">
        <span>Command template${host._hintDot('command_template')}</span>
        <textarea name="command_template" rows="3" spellcheck="false" .value=${host._val('command_template')}></textarea>
      </label>
      <div class="chips" id="cliPresets">
        ${presets.map(
          (preset) => html`
            <button
              class="chip"
              type="button"
              data-preset=${preset.command}
              @click=${() => host._setValue('command_template', preset.command)}
            ><span class="dot"></span>${preset.label}</button>
          `
        )}
      </div>
      ${host._renderField('cli_model', 'Model', {
        optional: 'optional',
        placeholder: 'Model name passed to {model} and HANDOFF_MODEL',
        spellcheck: false,
      })}
      ${host._renderField('cli_plan_model', 'Plan model', {
        optional: 'optional, plan-then-code',
        placeholder: 'Defaults to the model above',
        spellcheck: false,
        planOnly: true,
      })}
      <p class="hint">
        Placeholders: <code>{file}</code> <code>{filename}</code> <code>{content}</code>
        <code>{dir}</code> <code>{workdir}</code> <code>{model}</code>. Values are shell-quoted for you.
      </p>
      <div class="inline-actions">
        <button
          class="btn btn-secondary btn-small"
          id="cliPreviewBtn"
          type="button"
          @click=${host._previewCliCommand}
        >Preview command</button>
      </div>
    </div>
  `;
}

export function renderApiPanel(host: SettingsPanel, hidden: boolean) {
  const count = host.apiModels.length;
  const modelMeta = count ? `${count} models` : '';
  let noteText: string;
  if (count) {
    noteText = `Found ${count} model${count === 1 ? '' : 's'} on ${
      host.meta?.api_base_url || 'the local API'
    }.`;
  } else if (host.meta?.api_key_set) {
    noteText = 'A server-side API key is saved. Enter a base URL and load models.';
  } else {
    noteText = 'Enter a base URL and load models, or type a model id manually.';
  }
  const apiKeyPlaceholder = host.meta?.api_key_set
    ? 'Saved key — leave blank to keep'
    : 'Optional bearer token';
  return html`
    <div class="engine-panel" data-engine-panel="api" ?hidden=${hidden}>
      <div class="field-row">
        ${host._renderField('api_base_url', 'Base URL', {
          placeholder: 'http://127.0.0.1:1234',
          spellcheck: false,
        })}
        <button
          class="btn btn-secondary btn-small field-button"
          id="apiRefresh"
          type="button"
          ?disabled=${host._busy('apiRefresh')}
          @click=${host._loadApiModels}
        >${host._busy('apiRefresh') ? 'Loading…' : 'Refresh models'}</button>
      </div>
      <p class="hint">
        OpenAI-compatible endpoint. <code>/v1</code> is added when needed. Works with LM Studio,
        Ollama, vLLM, and llama.cpp servers.
      </p>
      ${host._renderField(
        'api_model',
        html`Model${modelMeta ? html` <em>${modelMeta}</em>` : nothing}`,
        { list: 'apiModels', placeholder: 'model-id', spellcheck: false }
      )}
      <div class="note" id="apiNote">${noteText}</div>
      ${host._renderField('api_plan_model', 'Plan model', {
        optional: 'optional, plan-then-code',
        list: 'apiModels',
        placeholder: 'Defaults to the model above',
        spellcheck: false,
        planOnly: true,
      })}
      ${host._renderField('api_key', 'API key', {
        optional: 'optional, stored server-side',
        type: 'password',
        placeholder: apiKeyPlaceholder,
        autocomplete: 'new-password',
        spellcheck: false,
      })}
      ${host._renderField('api_system_prompt', 'System prompt', {
        textarea: true,
        rows: 3,
      })}
      <div class="field-grid two">
        ${host._renderField('api_temperature', 'Temperature', {
          type: 'number',
          min: 0,
          max: 2,
          step: 0.1,
        })}
        ${host._renderField('api_max_tokens', 'Max tokens', {
          type: 'number',
          min: -1,
          step: 1,
        })}
      </div>
      <div class="field-grid two">
        ${host._renderSelect('api_thinking', 'Thinking', [
          { value: 'auto', label: 'auto (server default)' },
          { value: 'on', label: 'on' },
          { value: 'off', label: 'off' },
        ])}
        ${host._renderSelect('api_reasoning_effort', 'Thinking effort', [
          { value: 'default', label: 'default' },
          { value: 'none', label: 'none' },
          { value: 'minimal', label: 'minimal' },
          { value: 'low', label: 'low' },
          { value: 'medium', label: 'medium' },
          { value: 'high', label: 'high' },
          { value: 'xhigh', label: 'xhigh' },
          { value: 'max', label: 'max' },
        ])}
      </div>
    </div>
  `;
}

export function renderInstallerCard(host: SettingsPanel) {
  const state = host.installer || {};
  const options = host.installOptions;
  const binary = host.meta?.llama_binary || '';
  const active = ['resolving', 'downloading', 'extracting', 'verifying', 'cancelling'].includes(
    state.state
  );
  const installed = Boolean(binary);
  const dotClass =
    state.state === 'error'
      ? 'is-error'
      : active
      ? 'is-loading'
      : installed
      ? 'is-running'
      : '';
  const title = installed ? 'llama-server ready' : 'llama-server not found';
  const line = installed
    ? binary +
      (host.meta?.llama_variant ? ' · ' + host._variantLabel(host.meta.llama_variant) : '')
    : 'Download a managed build, or point the binary field at an existing llama-server.';
  const variants: any[] = options?.variants || [];
  const effective = host._effectiveVariant();
  const recommended = variants.find((variant) => variant.recommended);
  const showProgress =
    active && (state.percent != null || state.state === 'downloading' || state.state === 'extracting');
  let metaText: string;
  if (state.state === 'error') metaText = state.message || 'Install failed.';
  else if (active) {
    metaText =
      (state.message || 'Working…') +
      (state.percent != null ? ' · ' + state.percent + '%' : '') +
      (state.bytes && state.total
        ? ' · ' + formatBytes(state.bytes) + ' / ' + formatBytes(state.total)
        : '') +
      host._formatSpeed(state.speed);
  } else if (options) {
    metaText =
      host._platformText() +
      ' · ' +
      options.tag +
      (recommended
        ? ' · recommended ' + recommended.label + ' (' + formatBytes(recommended.size) + ')'
        : '');
  } else if (host.llamaInstallOptionsError) {
    metaText = host.llamaInstallOptionsError;
  } else {
    metaText = host._platformText() || 'Detecting platform and GPU…';
  }
  return html`
    <div class="toolchain-card" id="llamaToolchain">
      <div class="toolchain-main">
        <span class="status-dot ${dotClass}" id="llamaInstallDot"></span>
        <div>
          <strong id="llamaInstallTitle">${title}</strong>
          <p class="muted" id="llamaInstallLine">${line}</p>
        </div>
      </div>
      <div class="toolchain-actions">
        <select
          id="llamaVariant"
          aria-label="llama.cpp acceleration variant"
          @change=${(e: Event) => { host.llamaVariant = (e.target as HTMLSelectElement).value; }}
        >
          ${variants.map(
            (variant) =>
              html`<option value=${variant.id} .selected=${variant.id === effective}>${
                variant.label +
                (variant.recommended ? ' · recommended' : '') +
                ' · ' +
                formatBytes(variant.size)
              }</option>`
          )}
        </select>
        <button
          class="btn btn-secondary btn-small"
          id="llamaInstallBtn"
          type="button"
          ?disabled=${active || !options || host._busy('llamaInstall')}
          @click=${host._installLlama}
        >${active ? 'Installing…' : installed ? 'Update / reinstall' : 'Download llama.cpp'}</button>
        <button
          class="btn btn-secondary btn-small"
          id="llamaInstallCancel"
          type="button"
          ?hidden=${!active}
          @click=${host._cancelLlamaInstall}
        >Cancel</button>
      </div>
      <div class="download-progress" id="llamaInstallProgress" ?hidden=${!showProgress}>
        <div
          class="download-progress-fill"
          id="llamaInstallProgressFill"
          style=${`width:${showProgress ? state.percent || 0 : 0}%`}
        ></div>
      </div>
      <p class="hint" id="llamaInstallMeta">${metaText}</p>
    </div>
  `;
}

export function renderLlamaStatusCard(host: SettingsPanel) {
  const state = host.llama?.state || 'stopped';
  const dotClass =
    state === 'running'
      ? 'is-running'
      : state === 'loading'
      ? 'is-loading'
      : state === 'error'
      ? 'is-error'
      : '';
  const title =
    state === 'running'
      ? 'Local model ready'
      : state === 'loading'
      ? 'Loading model…'
      : state === 'error'
      ? 'Model error'
      : state === 'stopping'
      ? 'Stopping model…'
      : 'Local model idle';
  const line = host.llama?.message || basename(host.meta?.model_path) || 'No model loaded';
  const busy = state === 'running' || state === 'loading' || state === 'stopping';
  return html`
    <div class="llama-status-card" id="llamaSettingsStatus">
      <div class="llama-status-main">
        <span class="status-dot ${dotClass}" id="llamaSettingsDot"></span>
        <div>
          <strong id="llamaSettingsTitle">${title}</strong>
          <p class="muted" id="llamaSettingsLine">${line}</p>
        </div>
      </div>
      <div class="head-actions">
        <button
          class="btn btn-secondary btn-small"
          id="llamaStartBtn"
          type="button"
          ?disabled=${busy || host._busy('llamaStart')}
          @click=${host._startLlama}
        >Start</button>
        <button
          class="btn btn-secondary btn-small"
          id="llamaStopBtn"
          type="button"
          ?disabled=${!busy || host._busy('llamaStop')}
          @click=${host._stopLlama}
        >Stop</button>
      </div>
    </div>
  `;
}

export function renderLocalPanel(host: SettingsPanel, hidden: boolean) {
  const installed = Boolean(host.meta?.llama_binary);
  const stateNames: SelectOption[] = [
    { value: 'auto', label: 'auto' },
    { value: 'on', label: 'on' },
    { value: 'off', label: 'off' },
  ];
  const effortOptions: SelectOption[] = [
    { value: 'default', label: 'default' },
    { value: 'minimal', label: 'minimal' },
    { value: 'low', label: 'low' },
    { value: 'medium', label: 'medium' },
    { value: 'high', label: 'high' },
    { value: 'xhigh', label: 'xhigh' },
    { value: 'max', label: 'max' },
  ];
  const reasoningFormatOptions: SelectOption[] = [
    { value: 'auto', label: 'auto (server default)' },
    { value: 'none', label: 'none' },
    { value: 'deepseek', label: 'deepseek' },
    { value: 'deepseek-legacy', label: 'deepseek-legacy' },
  ];
  const kvOptions: SelectOption[] = [
    { value: 'default', label: 'server default' },
    { value: 'f16', label: 'f16' },
    { value: 'q8_0', label: 'q8_0' },
    { value: 'q4_0', label: 'q4_0' },
    { value: 'q4_1', label: 'q4_1' },
    { value: 'iq4_nl', label: 'iq4_nl' },
    { value: 'q5_0', label: 'q5_0' },
    { value: 'q5_1', label: 'q5_1' },
  ];
  return html`
    <div class="engine-panel" data-engine-panel="local" ?hidden=${hidden}>
      ${renderInstallerCard(host, )}

      <div class="field-row">
        ${host._renderField('llama_binary', 'llama-server binary', {
          placeholder: '/path/to/llama-server',
          spellcheck: false,
        })}
        <button
          class="btn btn-secondary btn-small field-button"
          id="llamaRefresh"
          type="button"
          ?disabled=${host._busy('ggufRefresh')}
          @click=${host._refreshGguf}
        >${host._busy('ggufRefresh') ? 'Scanning…' : 'Refresh models'}</button>
      </div>

      ${host._renderField('model_path', 'Model file', {
        placeholder: '/path/to/model.gguf',
        list: 'ggufModels',
        spellcheck: false,
      })}
      <div class="inline-actions">
        <button class="btn btn-secondary btn-small" id="browseModelsBtn" type="button" @click=${host._browseModels}>Browse models</button>
      </div>
      ${host._renderField('local_plan_model', 'Plan model', {
        optional: 'optional, plan-then-code',
        placeholder: 'A smaller GGUF, loaded only for planning',
        list: 'ggufModels',
        spellcheck: false,
        planOnly: true,
        fieldHint: 'The managed server swaps models between the plan and code passes.',
      })}
      ${host._renderField('models_dir', 'Models folder', {
        placeholder: '/path/to/models',
        spellcheck: false,
      })}
      ${host._renderField('llama_port', 'Port', { type: 'number', min: 1, max: 65535 })}

      <div class="field-grid two">
        ${host._renderSelect('llama_reasoning', 'Thinking', [
          { value: 'auto', label: 'auto (template default)' },
          { value: 'on', label: 'on' },
          { value: 'off', label: 'off' },
        ])}
        ${host._renderSelect('llama_reasoning_effort', 'Thinking effort', effortOptions)}
      </div>
      <div class="field-grid two">
        ${host._renderField('llama_reasoning_budget', 'Thinking budget', {
          optional: 'tokens',
          type: 'number',
          min: -1,
          max: 4000000,
          step: 1,
          placeholder: '-1',
        })}
        ${host._renderSelect('llama_reasoning_format', 'Thinking format', reasoningFormatOptions)}
      </div>

      <details class="advanced">
        <summary>Advanced model options</summary>
        <div class="field-grid two">
          ${host._renderField('llama_threads', 'Threads', {
            optional: 'optional',
            placeholder: 'auto',
            spellcheck: false,
          })}
          ${host._renderField('llama_extra_args', 'Extra args', {
            placeholder: '--flash-attn on',
            spellcheck: false,
          })}
        </div>
        ${host._renderField('local_system_prompt', 'System prompt', { textarea: true, rows: 3 })}
        <div class="field-grid two">
          ${host._renderField('local_temperature', 'Temperature', {
            type: 'number',
            min: 0,
            max: 2,
            step: 0.1,
          })}
          ${host._renderField('local_max_tokens', 'Max tokens', {
            type: 'number',
            min: -1,
            step: 1,
          })}
        </div>
        <div class="field-grid two">
          ${host._renderField('local_seed', 'Seed', {
            optional: '-1 random',
            type: 'number',
            min: -1,
            max: 2147483647,
            step: 1,
          })}
          ${host._renderField('local_top_k', 'Top K', {
            optional: '0 off',
            type: 'number',
            min: 0,
            max: 1000,
            step: 1,
          })}
        </div>
        <div class="field-grid two">
          ${host._renderField('local_top_p', 'Top P', {
            type: 'number',
            min: 0,
            max: 1,
            step: 0.01,
          })}
          ${host._renderField('local_repeat_penalty', 'Repeat penalty', {
            type: 'number',
            min: 0,
            max: 2,
            step: 0.01,
          })}
        </div>
      </details>

      <details class="advanced">
        <summary>Server tuning</summary>
        <div class="field-grid three">
          ${host._renderField('llama_ctx', 'Context', {
            type: 'number',
            min: 0,
            step: 512,
          })}
          ${host._renderField('llama_gpu_layers', 'GPU layers', { placeholder: 'auto' })}
          ${host._renderField('llama_parallel', 'Parallel slots', {
            optional: '0 default',
            type: 'number',
            min: 0,
            max: 256,
            step: 1,
          })}
        </div>
        <div class="field-grid two">
          ${host._renderSelect('llama_flash_attn', 'Flash attention', stateNames)}
          ${host._renderSelect('llama_jinja', 'Jinja templates', stateNames)}
        </div>
        <div class="field-grid three">
          ${host._renderField('llama_batch_size', 'Batch size', {
            optional: '0 default',
            type: 'number',
            min: 0,
            max: 65536,
            step: 1,
          })}
          ${host._renderField('llama_ubatch_size', 'Micro-batch', {
            optional: '0 default',
            type: 'number',
            min: 0,
            max: 65536,
            step: 1,
          })}
          ${host._renderField('llama_cache_reuse', 'Prefix cache', {
            optional: '0 off',
            type: 'number',
            min: 0,
            max: 65536,
            step: 1,
          })}
        </div>
        <div class="field-grid two">
          ${host._renderSelect('llama_kv_type_k', 'KV cache K', kvOptions)}
          ${host._renderSelect('llama_kv_type_v', 'KV cache V', kvOptions)}
        </div>
        ${host._renderSwitch(
          'llama_mmap',
          'Memory-map model file',
          'Off loads the whole model into RAM instead of mapping it.'
        )}
        ${host._renderSwitch(
          'llama_mlock',
          'Lock model in RAM',
          'Prevents swapping; needs enough memory for the full model.'
        )}
        <div class="field-grid three">
          ${host._renderSelect(
            'llama_split_mode',
            'Split mode',
            [
              { value: 'default', label: 'server default' },
              { value: 'none', label: 'none' },
              { value: 'layer', label: 'layer' },
              { value: 'row', label: 'row' },
              { value: 'tensor', label: 'tensor' },
            ]
          )}
          ${host._renderField('llama_tensor_split', 'Tensor split', {
            placeholder: '3,1',
            spellcheck: false,
          })}
          ${host._renderField('llama_main_gpu', 'Main GPU', {
            optional: '0 default',
            type: 'number',
            min: 0,
            max: 16,
            step: 1,
          })}
        </div>
      </details>

      ${renderLlamaStatusCard(host, )}

      <div class="inline-actions">
        <button
          class="btn btn-secondary btn-small"
          id="llamaPreviewBtn"
          type="button"
          ?disabled=${host._busy('llamaPreview')}
          @click=${host._previewLlamaCommand}
        >${host._busy('llamaPreview') ? 'Building…' : 'Preview command'}</button>
      </div>

      ${installed
        ? nothing
        : html`
            <div class="note" id="llamaBuildNote">
              Needs <code>llama-server</code>. Build it from llama.cpp with
              <code>cmake -B build &amp;&amp; cmake --build build -t llama-server</code>,
              then point the binary field at it.
            </div>
          `}
    </div>
  `;
}

export function renderPluginProviderPanel(host: SettingsPanel, option: EngineOption, hidden: boolean) {
  return html`
    <div class="engine-panel" data-engine-panel=${option.id} data-plugin-panel="1" ?hidden=${hidden}>
      <div class="note">${option.description}</div>
      <p class="hint">Configure this provider in Settings → Plugins.</p>
      <div class="inline-actions">
        <button
          class="btn btn-secondary btn-small"
          type="button"
          data-plugin-configure=${option.id}
          @click=${() => host._configurePluginFromEngine(option.id)}
        >Configure in Settings</button>
      </div>
    </div>
  `;
}

