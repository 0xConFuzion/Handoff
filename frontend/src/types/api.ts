export type QueueItem = { id:string; name?:string; status:'pending'|'running'|'done'|'error'; progress?:number };
export type StepModelOverride = { model:string; engine:string };
export type StepAction =
  | { type:'backup' }
  | { type:'agent'; engine?:string; model?:string }
  | { type:'command'; command:string; timeout?:number };
export type QueueFile = {
  filename:string;
  title:string;
  enabled:boolean;
  position:number;
  steps?: Step[];
  stepsError?: string | null;
  lastRun?: { run_id:number; status:string; note?:string; finished_at?:string };
  changedSinceRun?:boolean;
  githubReadonly?:boolean;
  mode?: 'single' | 'steps';
  stepsMode?:boolean;
  stepsImporter?:string;
  runnerId?:string;
  stepParser?:string;
  model?:string;
  modelEngine?:string;
  stepModels?: Record<string, StepModelOverride>;
};
export type Step = { index:number; title:string; key:string; kind:string; completed:boolean; start_line:number; end_line:number; section?:string; excerpt:string; modelOverride?:string; action?:StepAction };
export type ModelSuggestion = { value:string; engine:string };
export type RunnerRun = { id:string; name:string; status:'idle'|'running'|'completed'|'failed'; startedAt?:string };
export type RunnerSummary = {
  id: string;
  name: string;
  position: number;
  is_default: boolean;
  queue_count: number;
  enabled_count: number;
  has_settings: boolean;
  created_at?: string;
  updated_at?: string;
};
export type HistoryEntry = { id:string; name:string; createdAt:string; status:string };
export type ModelInfo = { id:string; name:string; provider:string; enabled:boolean };
export type SettingsField = {
  key:string;
  label:string;
  type:string; 
  section?:string;
  hint?:string;
  advanced?:boolean;
  options?: (string | {value:string;label:string})[];
  min?:number;
  max?:number;
  step?:number;
  unit?:string;
  placeholder?:string;
  show_if?: string | null;
};
export type SettingsSchema = {
  schema: SettingsField[];
  settings: Record<string, unknown>;
  detected?: any[];
  llama?: any;
  sandbox?: { available?: boolean; container?: boolean };
  runner?: { id: string; name: string; is_default: boolean };
};
export type Settings = Record<string,unknown>;

export type ModelProfile = {
  label?: string;
  engine?: string;
  settings?: Record<string, string>;
};
export type ModelProfilesData = {
  path?: string;
  active?: string;
  profiles: Record<string, ModelProfile>;
  errors?: string[];
};

export type PluginConfigField = {
  key: string;
  label?: string;
  type?: string;
  description?: string;
  optional?: boolean;
  default?: unknown;
  options?: { value: string; label: string }[];
};
export type PluginDescriptor = {
  id: string;
  name: string;
  version?: string;
  kind: string;
  description?: string;
  builtin?: boolean;
  bundled?: boolean;
  enabled: boolean;
  healthy: boolean;
  error?: string;
  config_schema?: PluginConfigField[];
  config_actions?: { id: string; label?: string }[];
  config?: Record<string, unknown>;
  status?: any;
  last_probe?: any;
};

export type RunItem = {
  id: number;
  run_id: number;
  filename: string;
  position: number;
  status: string;
  exit_code?: number | null;
  note?: string | null;
  started_at?: string | null;
  finished_at?: string | null;
  parent_id?: number | null;
  step_index?: number;
  step_key?: string;
  title?: string | null;
  model?: string;
  kind?: string;
  source_start?: number | null;
  source_end?: number | null;
  [key: string]: any;
};

export type RunLogEntry = {
  id?: number;
  run_id?: number;
  item_id?: number | null;
  ts?: string;
  stream?: string;
  text: string;
};

export type RunTask = {
  id: string;
  run_id?: number;
  item_id?: number | null;
  title?: string;
  status: string;
  detached?: boolean;
  created_at?: string;
  started_at?: string | null;
  finished_at?: string | null;
  exit_code?: number | null;
  last_activity?: string | null;
  output_bytes?: number;
  note?: string | null;
  [key: string]: any;
};

export type RunContext = {
  run_id?: number;
  item_id?: number | null;
  step?: number | null;
  model?: string;
  role?: string;
  context_tokens?: number | null;
  context_window?: number | null;
  kv_cache_pct?: number | null;
  [key: string]: any;
};

export type ToolApproval = {
  id: string;
  item_id?: number | null;
  tool_name?: string;
  summary?: string;
  read_only?: boolean;
  tool_read_only?: boolean;
  arguments?: Record<string, unknown>;
  deadline?: number;
  decision?: string | null;
  [key: string]: any;
};

export type ApprovalVerdict = {
  decision?: string;
  risk?: string;
  confidence?: string;
  source?: string;
  reason?: string;
  [key: string]: any;
};

export type ReviewEvent = {
  kind?: string;
  approval_id?: string;
  item_id?: number | null;
  command?: string;
  verdict?: ApprovalVerdict;
  stats?: Record<string, any>;
  judge_model?: string;
  last_verdict?: Record<string, any>;
  last_triage?: any;
  [key: string]: any;
};

export type RunRecord = {
  id: number;
  status: string;
  started_at: string;
  finished_at?: string | null;
  total_items?: number;
  completed_items?: number;
  total_steps?: number;
  completed_steps?: number;
  command_template?: string;
  workdir?: string;
  engine?: string;
  runner_id?: string;
  runner_name?: string;
  items?: RunItem[];
  interrupted?: boolean;
  backups?: any[];
  tasks?: RunTask[];
  logs?: RunLogEntry[];
  llama_issues?: any[];
  llama_log_lines?: number;
  llama_errors?: number;
  llama_warnings?: number;
  [key: string]: any;
};

export type RunnerSnapshot = {
  state: string;
  lifecycle?: string;
  operation?: string | null;
  run: RunRecord | null;
  logs?: RunLogEntry[];
  current_item_id?: number | null;
  pending_approval?: ToolApproval | null;
  tasks?: RunTask[];
  context?: RunContext | null;
  completed_items?: number;
  completed_steps?: number;
};

export type HistoryRunSummary = {
  id: number;
  status: string;
  started_at: string;
  finished_at?: string | null;
  total_items?: number;
  completed_items?: number;
  total_steps?: number;
  completed_steps?: number;
  command_template?: string;
  workdir?: string;
  engine?: string;
  runner_id?: string;
  runner_name?: string;
  success_count?: number;
  failed_count?: number;
  cancelled_count?: number;
  skipped_count?: number;
  item_count?: number;
  items?: { filename: string; status: string; note?: string | null }[];
  llama_errors?: number;
  llama_warnings?: number;
  [key: string]: any;
};

export type HistoryRunDetail = RunRecord & {
  items: RunItem[];
  tasks?: RunTask[];
  logs?: RunLogEntry[];
  llama_issues?: any[];
  llama_log_lines?: number;
};

export type LocalModel = {
  path: string;
  name: string;
  size: number;
  directory?: string;
  [key: string]: any;
};

export type ModelSource = {
  id: string;
  name: string;
  description?: string;
  storage_subdir?: string;
  config_schema?: PluginConfigField[];
};

export type ModelSearchResult = {
  id: string;
  name?: string;
  pipeline_tag?: string;
  downloads?: number;
  likes?: number;
  gated?: boolean;
  [key: string]: any;
};

export type ModelFile = {
  name: string;
  size?: number;
  quant?: string;
  sha256?: string;
  is_mmproj?: boolean;
  split?: { prefix: string; count: number; index: number };
  shard?: { prefix: string; count: number; index: number };
  [key: string]: any;
};

export type ModelDetail = {
  id: string;
  files: ModelFile[];
  license?: string;
  pipeline_tag?: string;
  downloads?: number;
  recommended?: string;
  url?: string;
  [key: string]: any;
};

export type ModelDownloadStatus = {
  state?: string;
  source_id?: string;
  repo?: string;
  file?: string;
  files?: string[];
  bytes?: number;
  total?: number;
  percent?: number;
  speed?: number;
  eta?: number | null;
  message?: string;
  path?: string;
  started_at?: string;
  updated_at?: string;
  [key: string]: any;
};

export type ModelDownloadManifest = {
  manifest?: string;
  directory?: string;
  source_id?: string;
  repo?: string;
  files?: string[];
  state?: string;
  total?: number;
  primary?: string;
  error?: string;
  updated_at?: string;
  downloaded_at?: string;
  started_at?: string;
  orphan?: boolean;
  path?: string;
  bytes?: number;
  modified?: number;
  [key: string]: any;
};
