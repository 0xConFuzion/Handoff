export type EngineOption = {
  id: string;
  label: string;
  description: string;
  icon: string;
  disabled: boolean;
  title: string;
  plugin?: boolean;
};

export type SelectOption = { value: string; label: string };
