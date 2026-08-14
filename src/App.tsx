import React, { useState, useEffect } from 'react';
import {
  INITIAL_CAMPAIGNS,
  INITIAL_TEMPLATES,
  INITIAL_DATA_SOURCES,
  INITIAL_KPIS,
  INITIAL_NOTIFICATIONS,
} from './data/initialData';
import { Campaign, SurveyTemplate, DataSource, BuilderState } from './types';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { Breadcrumb } from './components/layout/Breadcrumb';
import { CampaignsList } from './components/campaigns/CampaignsList';
import { BuilderMain } from './components/builder/BuilderMain';
import { SurveysList } from './components/surveys/SurveysList';
import { SurveyDrawer } from './components/surveys/SurveyDrawer';
import { AnalyticsView } from './components/analytics/AnalyticsView';
import { DataSourcesView } from './components/integrations/DataSourcesView';
import { ChannelSettingsView } from './components/integrations/ChannelSettingsView';
import { WidgetSetupView } from './components/integrations/WidgetSetupView';
import { EvaAssistant } from './components/ai/EvaAssistant';
import { CommandPalette } from './components/command/CommandPalette';

export const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<string>('campaigns');
  const [campaigns, setCampaigns] = useState<Campaign[]>(INITIAL_CAMPAIGNS);
  const [templates, setTemplates] = useState<SurveyTemplate[]>(INITIAL_TEMPLATES);
  const [dataSources, setDataSources] = useState<DataSource[]>(INITIAL_DATA_SOURCES);
  const [kpis] = useState(INITIAL_KPIS);
  const [notifications] = useState(INITIAL_NOTIFICATIONS);

  // Theme & Tenant State
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [tenant, setTenant] = useState<'default' | 'aramark'>('default');

  // Overlays
  const [isEvaOpen, setIsEvaOpen] = useState(false);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<SurveyTemplate | null>(null);
  const [isSurveyDrawerOpen, setIsSurveyDrawerOpen] = useState(false);

  // Builder State
  const initialBuilderState: BuilderState = {
    step: 1,
    s1open: 'type',
    channel: 'sms',
    tmpl: 'tmpl-1',
    source: 'ds-lon',
    groups: [
      {
        join: 'AND',
        rows: [
          { field: 'store location', op: 'is', value: 'Marble Arch, London' },
          { field: 'last purchased product', op: 'equals', value: 'Luna Handbag' },
          { field: 'days since last purchase', op: 'greater than', value: '14' },
        ],
      },
    ],
    counting: false,
    trigMode: 'recurring',
    trigDelay: '3',
    trigStart: '2026-08-20',
    onsite: {
      exitIntent: { enabled: true, n: '1' },
      timeOnPage: { enabled: false, n: '45' },
      afterCheckout: { enabled: true, n: '5' },
    },
    placement: { web: 'bottom', app: 'bottom' },
    volumeMode: 'sample',
    samplePct: '100',
    fixedN: '5000',
    quotaEnabled: false,
    quotaN: '1000',
    cooldown: { enabled: true, days: '30' },
    lifetimeCap: { enabled: false, n: '3', period: '90' },
    suppressAfterResponse: { enabled: true, days: '60' },
    sessionCap: { enabled: true, n: '1' },
    suppressDismiss: { enabled: false, n: '14' },
    activateWhen: 'now',
    activateDate: '',
    activateTime: '09:00',
  };

  const [builderState, setBuilderState] = useState<BuilderState>(initialBuilderState);

  // Apply theme attributes to document body
  useEffect(() => {
    document.documentElement.setAttribute('data-sf-theme', theme);
    document.documentElement.setAttribute('data-sf-tenant', tenant);
  }, [theme, tenant]);

  // Global shortcut listeners (⌘K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNewCampaign = () => {
    setBuilderState(initialBuilderState);
    setCurrentView('builder');
  };

  const handleEditCampaign = (c: Campaign) => {
    setBuilderState({
      ...initialBuilderState,
      channel: c.channelId,
    });
    setCurrentView('builder');
  };

  const handleUseTemplate = (tmpl: SurveyTemplate) => {
    setBuilderState({
      ...initialBuilderState,
      tmpl: tmpl.id,
      channel: tmpl.ch[0] || 'sms',
    });
    setCurrentView('builder');
  };

  const handleOpenEditQuestions = (tmpl: SurveyTemplate) => {
    setEditingTemplate(tmpl);
    setIsSurveyDrawerOpen(true);
  };

  const handleSaveTemplate = (updated: SurveyTemplate) => {
    setTemplates((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
  };

  const handleAddDataSource = (newDs: DataSource) => {
    setDataSources((prev) => [...prev, newDs]);
  };

  const handleActivateCampaign = () => {
    const newCamp: Campaign = {
      id: `cmp-${Date.now()}`,
      name: `${templates.find((t) => t.id === builderState.tmpl)?.name || 'Custom CSAT'} (${(builderState.channel || 'SMS').toUpperCase()})`,
      channel: (builderState.channel || 'SMS').toUpperCase(),
      channelId: builderState.channel || 'sms',
      status: builderState.activateWhen === 'scheduled' ? 'Scheduled' : 'Live',
      tone: 'success',
      responses: `0 / ${builderState.samplePct === '100' ? '9,840' : '2,500'}`,
      target: '9,840',
      rate: '0.0%',
      rateNote: builderState.activateWhen === 'scheduled' ? 'Scheduled for future launch' : 'Live & dispatching',
      updated: 'Just now',
    };
    setCampaigns([newCamp, ...campaigns]);
    setCurrentView('campaigns');
  };

  const getBreadcrumbs = () => {
    switch (currentView) {
      case 'builder':
        return [
          { label: 'Campaigns', onClick: () => setCurrentView('campaigns') },
          { label: `Campaign Builder (Step ${builderState.step} of 5)`, active: true },
        ];
      case 'surveys':
        return [{ label: 'Customer Experience' }, { label: 'Surveys Library & Questionnaires', active: true }];
      case 'analytics':
        return [{ label: 'Customer Experience' }, { label: 'Analytics & CSAT Dashboard', active: true }];
      case 'ds':
        return [{ label: 'Integrations' }, { label: 'Data Sources & POS Connectors', active: true }];
      case 'channels':
        return [{ label: 'Integrations' }, { label: 'SMS & WhatsApp Channel Settings', active: true }];
      case 'widget':
        return [{ label: 'Integrations' }, { label: 'Website On-Site Widget Setup', active: true }];
      case 'campaigns':
      default:
        return [{ label: 'Customer Experience' }, { label: 'Campaigns Management', active: true }];
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', width: '100vw', overflow: 'hidden' }}>
      {/* Sidebar */}
      <Sidebar
        currentView={currentView}
        onNavigate={(view) => setCurrentView(view)}
        onOpenEva={() => setIsEvaOpen(true)}
        theme={theme}
        onToggleTheme={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        tenant={tenant}
        onToggleTenant={() => setTenant(tenant === 'default' ? 'aramark' : 'default')}
      />

      {/* Main Body */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>
        {/* Top Header */}
        <Header
          notifications={notifications}
          onOpenCommand={() => setIsCommandOpen(true)}
          onOpenEva={() => setIsEvaOpen(true)}
          onNewCampaign={handleNewCampaign}
        />

        {/* Viewport Content */}
        <main
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '28px 32px',
            backgroundColor: 'var(--sf-background-secondary)',
          }}
        >
          <div style={{ maxWidth: '1360px', margin: '0 auto' }}>
            <Breadcrumb items={getBreadcrumbs()} />

            {currentView === 'campaigns' && (
              <CampaignsList
                campaigns={campaigns}
                onNewCampaign={handleNewCampaign}
                onEditCampaign={handleEditCampaign}
                onViewAnalytics={() => setCurrentView('analytics')}
              />
            )}

            {currentView === 'builder' && (
              <BuilderMain
                state={builderState}
                onUpdateState={(updates) => setBuilderState((prev) => ({ ...prev, ...updates }))}
                templates={templates}
                dataSources={dataSources}
                onOpenQuestionDrawer={handleOpenEditQuestions}
                onCancel={() => setCurrentView('campaigns')}
                onActivate={handleActivateCampaign}
                onViewAnalytics={() => setCurrentView('analytics')}
                onNewCampaign={handleNewCampaign}
              />
            )}

            {currentView === 'surveys' && (
              <SurveysList
                templates={templates}
                onUseTemplate={handleUseTemplate}
                onEditTemplate={handleOpenEditQuestions}
                onNewTemplate={() => {
                  const newT: SurveyTemplate = {
                    id: `tmpl-${Date.now()}`,
                    name: 'Custom CSAT Questionnaire',
                    source: 'Custom',
                    q: 3,
                    time: '45 sec',
                    ch: ['sms', 'whatsapp', 'web', 'app', 'email'],
                    desc: 'Custom survey questionnaire crafted for targeted customer touchpoints.',
                    questions: [
                      { id: '1', text: 'How satisfied were you with your visit today?', type: 'rating' },
                      { id: '2', text: 'Was the team helpful and courteous?', type: 'rating' },
                      { id: '3', text: 'Any comments for us?', type: 'text' },
                    ],
                  };
                  setTemplates([newT, ...templates]);
                  handleOpenEditQuestions(newT);
                }}
              />
            )}

            {currentView === 'analytics' && <AnalyticsView kpis={kpis} />}

            {currentView === 'ds' && (
              <DataSourcesView
                dataSources={dataSources}
                onAddDataSource={handleAddDataSource}
              />
            )}

            {currentView === 'channels' && <ChannelSettingsView />}

            {currentView === 'widget' && <WidgetSetupView />}
          </div>
        </main>
      </div>

      {/* Floating Eva AI Drawer */}
      <EvaAssistant isOpen={isEvaOpen} onClose={() => setIsEvaOpen(false)} />

      {/* Global ⌘K Command Palette */}
      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        onNavigate={(view) => setCurrentView(view)}
        onNewCampaign={handleNewCampaign}
        onOpenEva={() => setIsEvaOpen(true)}
      />

      {/* Survey Question Editor Drawer */}
      <SurveyDrawer
        isOpen={isSurveyDrawerOpen}
        onClose={() => setIsSurveyDrawerOpen(false)}
        template={editingTemplate}
        onSaveTemplate={handleSaveTemplate}
      />
    </div>
  );
};
