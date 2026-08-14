export type ChannelType = 'sms' | 'whatsapp' | 'web' | 'app' | 'email';

export type StatusTone = 'success' | 'warning' | 'danger' | 'neutral';

export interface Campaign {
  id: string;
  name: string;
  channel: string;
  channelId: ChannelType;
  status: string;
  tone: StatusTone;
  responses: string;
  target: string;
  rate: string;
  rateNote: string;
  updated: string;
}

export interface SurveyTemplate {
  id: string;
  name: string;
  source: 'ServeFirst' | 'Custom';
  q: number;
  time: string;
  ch: ChannelType[];
  desc: string;
  questions?: Question[];
}

export type QuestionType = 'rating' | 'nps' | 'single' | 'multi' | 'text';

export interface Question {
  id: string;
  text: string;
  type: QuestionType;
  options?: string[];
}

export interface FilterRow {
  field: string;
  op: string;
  value: string;
}

export interface FilterGroup {
  join: 'AND' | 'OR';
  rows: FilterRow[];
}

export interface DataSource {
  id: string;
  name: string;
  type: string;
  endpoint: string;
  schedule: string;
  lastSync: string;
  owner: string;
  status: 'Connected' | 'Syncing' | 'Error';
  rows: number;
  map: Record<string, string>;
}

export interface NotificationItem {
  id: string;
  icon: string;
  tone: StatusTone;
  title: string;
  body: string;
  time: string;
  unread: boolean;
}

export interface KPI {
  label: string;
  value: string;
  unit?: string;
  delta?: string;
  deltaLabel?: string;
  icon?: string;
}

export interface OnsiteTriggers {
  exitIntent: { enabled: boolean; n: string };
  timeOnPage: { enabled: boolean; n: string };
  afterCheckout: { enabled: boolean; n: string };
}

export interface BuilderState {
  step: number;
  s1open: 'type' | 'template';
  channel: ChannelType | null;
  tmpl: string | null;
  source: string;
  groups: FilterGroup[];
  counting: boolean;
  trigMode: 'recurring' | 'once' | 'refresh';
  trigDelay: string;
  trigStart: string;
  onsite: OnsiteTriggers;
  placement: { web: string; app: string };
  volumeMode: 'sample' | 'fixed';
  samplePct: string;
  fixedN: string;
  quotaEnabled: boolean;
  quotaN: string;
  cooldown: { enabled: boolean; days: string };
  lifetimeCap: { enabled: boolean; n: string; period: string };
  suppressAfterResponse: { enabled: boolean; days: string };
  sessionCap: { enabled: boolean; n: string };
  suppressDismiss: { enabled: boolean; n: string };
  activateWhen: 'now' | 'scheduled';
  activateDate: string;
  activateTime: string;
}
