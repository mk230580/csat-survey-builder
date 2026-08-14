import { Campaign, SurveyTemplate, DataSource, KPI, NotificationItem } from '../types';

export const INITIAL_CAMPAIGNS: Campaign[] = [
  {
    id: 'cmp-1',
    name: 'Post-purchase CSAT (UK)',
    channel: 'SMS Text',
    channelId: 'sms',
    status: 'Live',
    tone: 'success',
    responses: '2,410 / 3,000',
    target: '3,000',
    rate: '31.4%',
    rateNote: '31.4% response rate · on track',
    updated: 'Today, 14:32'
  },
  {
    id: 'cmp-2',
    name: 'Store Visit NPS Q3',
    channel: 'WhatsApp Business',
    channelId: 'whatsapp',
    status: 'Live',
    tone: 'success',
    responses: '5,892 / 7,200',
    target: '7,200',
    rate: '42.1%',
    rateNote: '42.1% response rate · high engagement',
    updated: 'Today, 11:15'
  },
  {
    id: 'cmp-3',
    name: 'Checkout Drop-off Survey',
    channel: 'Website Widget',
    channelId: 'web',
    status: 'Needs attention',
    tone: 'warning',
    responses: '184 / 1,200',
    target: '1,200',
    rate: '6.2%',
    rateNote: '6.2% response rate · low completion',
    updated: 'Yesterday, 18:40'
  },
  {
    id: 'cmp-4',
    name: 'VIP Hospitality Feedback',
    channel: 'Email Campaign',
    channelId: 'email',
    status: 'Scheduled',
    tone: 'neutral',
    responses: '0 / 450',
    target: '450',
    rate: '—',
    rateNote: 'Starts 1 Sep 2026 at 09:00',
    updated: '12 Aug 2026'
  },
  {
    id: 'cmp-5',
    name: 'App Onboarding Micro-survey',
    channel: 'In-App Mobile',
    channelId: 'app',
    status: 'Live',
    tone: 'success',
    responses: '3,120 / 4,000',
    target: '4,000',
    rate: '51.8%',
    rateNote: '51.8% response rate · top performing',
    updated: '10 Aug 2026'
  },
  {
    id: 'cmp-6',
    name: 'Mystery Shopper Compliance Audit',
    channel: 'Email Campaign',
    channelId: 'email',
    status: 'Draft',
    tone: 'neutral',
    responses: '0 / 120',
    target: '120',
    rate: '—',
    rateNote: 'Configuration incomplete',
    updated: '8 Aug 2026'
  }
];

export const INITIAL_TEMPLATES: SurveyTemplate[] = [
  {
    id: 'tmpl-1',
    name: 'Post-Visit CSAT',
    source: 'ServeFirst',
    q: 5,
    time: '1 min',
    ch: ['sms', 'whatsapp', 'web', 'app', 'email'],
    desc: 'Standard 5-point customer satisfaction metric with key touchpoint drivers.',
    questions: [
      { id: 'q1', text: 'How satisfied were you with your visit today?', type: 'rating' },
      { id: 'q2', text: 'Was the store clean and well presented?', type: 'rating' },
      { id: 'q3', text: 'How helpful was the team member who served you?', type: 'rating' },
      { id: 'q4', text: 'How was the value for money?', type: 'rating' },
      { id: 'q5', text: 'Anything we could have done better?', type: 'text' }
    ]
  },
  {
    id: 'tmpl-2',
    name: 'NPS Quick Check',
    source: 'ServeFirst',
    q: 2,
    time: '30 sec',
    ch: ['sms', 'whatsapp', 'web', 'app'],
    desc: 'Two-question Net Promoter Score loyalty metric with an open text follow-up.',
    questions: [
      { id: 'q1', text: 'How likely are you to recommend us to a friend or colleague?', type: 'nps' },
      { id: 'q2', text: 'What was the main reason for your score?', type: 'text' }
    ]
  },
  {
    id: 'tmpl-3',
    name: 'Comprehensive Experience Audit',
    source: 'ServeFirst',
    q: 8,
    time: '3 min',
    ch: ['web', 'email'],
    desc: 'In-depth audit questionnaire covering staff, cleanliness, product choice, and speed.',
    questions: [
      { id: 'q1', text: 'How would you rate your overall experience?', type: 'rating' },
      { id: 'q2', text: 'How clean was the facility?', type: 'rating' },
      { id: 'q3', text: 'Did staff greet you promptly?', type: 'single', options: ['Yes', 'No', 'Not applicable'] },
      { id: 'q4', text: 'How satisfied were you with product availability?', type: 'rating' },
      { id: 'q5', text: 'How easy was the checkout process?', type: 'rating' },
      { id: 'q6', text: 'Which areas could be improved?', type: 'multi', options: ['Cleanliness', 'Wait times', 'Staff assistance', 'Pricing'] },
      { id: 'q7', text: 'How likely are you to visit again?', type: 'rating' },
      { id: 'q8', text: 'Any additional comments for our management team?', type: 'text' }
    ]
  },
  {
    id: 'tmpl-4',
    name: 'Single-Touch CSAT',
    source: 'ServeFirst',
    q: 1,
    time: '15 sec',
    ch: ['sms', 'whatsapp', 'web', 'app', 'email'],
    desc: 'Ultra-high-response single 1-to-5 star rating for instant feedback.',
    questions: [
      { id: 'q1', text: 'How was your experience today?', type: 'rating' }
    ]
  },
  {
    id: 'tmpl-5',
    name: 'Product & Service Feedback',
    source: 'Custom',
    q: 4,
    time: '1 min',
    ch: ['web', 'app', 'email'],
    desc: 'Feedback on recent purchases, delivery times, and product quality.',
    questions: [
      { id: 'q1', text: 'Did the product meet your expectations?', type: 'single', options: ['Exceeded', 'Met', 'Below'] },
      { id: 'q2', text: 'How would you rate product quality?', type: 'rating' },
      { id: 'q3', text: 'Was the delivery on time?', type: 'single', options: ['Yes', 'No'] },
      { id: 'q4', text: 'Any suggestions for our product team?', type: 'text' }
    ]
  }
];

export const INITIAL_DATA_SOURCES: DataSource[] = [
  {
    id: 'ds-lon',
    name: 'London Marble Arch POS',
    type: 'PostgreSQL DB',
    endpoint: 'db.prod.servefirst.co.uk:5432/pos_london',
    schedule: 'Hourly sync (:00)',
    lastSync: 'Today, 14:00',
    owner: 'IT Operations (Alex Turner)',
    status: 'Connected',
    rows: 18450,
    map: {
      customerId: 'cust_id',
      email: 'customer_email',
      phone: 'mobile_number',
      name: 'full_name',
      consent: 'marketing_consent_flag',
      lastVisit: 'transaction_timestamp',
      store: 'store_code'
    }
  },
  {
    id: 'ds-man',
    name: 'Manchester Flagship CRM',
    type: 'Salesforce Connector',
    endpoint: 'https://servefirst.my.salesforce.com/services/data/v58.0',
    schedule: 'Daily at 02:00',
    lastSync: 'Today, 02:00',
    owner: 'CRM Team (Priya Raman)',
    status: 'Connected',
    rows: 34120,
    map: {
      customerId: 'Contact.Id',
      email: 'Contact.Email',
      phone: 'Contact.MobilePhone',
      name: 'Contact.Name',
      consent: 'Contact.HasOptedOutOfEmail',
      lastVisit: 'Contact.LastActivityDate',
      store: 'Contact.Preferred_Branch__c'
    }
  },
  {
    id: 'ds-shop',
    name: 'E-Commerce Shopify UK',
    type: 'Shopify API Webhooks',
    endpoint: 'https://servefirst-uk.myshopify.com/admin/api/2026-04',
    schedule: 'Real-time webhooks',
    lastSync: '2 minutes ago',
    owner: 'Digital CX (Chloe Davies)',
    status: 'Connected',
    rows: 89300,
    map: {
      customerId: 'customer.id',
      email: 'customer.email',
      phone: 'customer.phone',
      name: 'customer.default_address.name',
      consent: 'customer.accepts_marketing',
      lastVisit: 'order.created_at',
      store: 'order.location_id'
    }
  },
  {
    id: 'ds-bham',
    name: 'Birmingham Bullring Kiosk',
    type: 'ServeFirst Kiosk Terminal',
    endpoint: 'kiosk-gateway.servefirst.co.uk/dev/terminal-082',
    schedule: 'Hourly batch',
    lastSync: 'Today, 13:00',
    owner: 'Retail Ops (Marcus Lee)',
    status: 'Connected',
    rows: 6240,
    map: {
      customerId: 'ticket_id',
      email: 'visitor_email',
      phone: 'visitor_phone',
      name: 'visitor_name',
      consent: 'opt_in_boolean',
      lastVisit: 'checkin_time',
      store: 'terminal_zone'
    }
  }
];

export const INITIAL_KPIS: KPI[] = [
  {
    label: 'Overall CSAT Score',
    value: '4.7',
    unit: '/ 5.0',
    delta: '+0.3',
    deltaLabel: 'vs last month',
    icon: 'star'
  },
  {
    label: 'Survey Response Rate',
    value: '38.6%',
    delta: '+4.2%',
    deltaLabel: 'vs target (30%)',
    icon: 'trending-up'
  },
  {
    label: 'Net Promoter Score',
    value: '68',
    unit: 'NPS',
    delta: '+6 pts',
    deltaLabel: 'industry avg: 52',
    icon: 'smile'
  },
  {
    label: 'Total Feedback Collected',
    value: '14,848',
    delta: '+18%',
    deltaLabel: 'this quarter',
    icon: 'message-circle'
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    icon: 'alert-triangle',
    tone: 'warning',
    title: 'Checkout Drop-off survey needs attention',
    body: 'Response rate dropped to 6.2% over the last 48 hours.',
    time: '10m ago',
    unread: true
  },
  {
    id: 'n2',
    icon: 'check-circle',
    tone: 'success',
    title: 'Nightly POS sync completed',
    body: '1,420 new verified transactions ingested from London Marble Arch.',
    time: '2h ago',
    unread: true
  },
  {
    id: 'n3',
    icon: 'message-circle',
    tone: 'success',
    title: 'WhatsApp Business quota approved',
    body: 'Meta increased template message sending tier to Tier 2 (10k/day).',
    time: 'Yesterday',
    unread: false
  }
];

export const SAMPLE_CUSTOMERS = [
  { id: '1', name: 'E**** M*******', email: 'e****@g*****.com', phone: '+44 7700 ••••12', store: 'Marble Arch, London', date: 'Today, 12:44', consent: true },
  { id: '2', name: 'J**** S****', email: 'j****@o*****.com', phone: '+44 7700 ••••45', store: 'Marble Arch, London', date: 'Today, 11:20', consent: true },
  { id: '3', name: 'S**** P*****', email: 's****@i*****.com', phone: '+44 7700 ••••89', store: 'Marble Arch, London', date: 'Today, 09:50', consent: true },
  { id: '4', name: 'A**** H*******', email: '—', phone: '+44 7700 ••••22', store: 'Marble Arch, London', date: 'Yesterday, 17:15', consent: false },
  { id: '5', name: 'R**** B*****', email: 'r****@b*****.co.uk', phone: '+44 7700 ••••61', store: 'Marble Arch, London', date: 'Yesterday, 15:30', consent: true },
  { id: '6', name: 'M**** K****', email: 'm****@g*****.com', phone: '+44 7700 ••••99', store: 'Marble Arch, London', date: 'Yesterday, 14:02', consent: true },
];
