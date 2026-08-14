import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Save, Eye, FileText, CheckCircle2 } from 'lucide-react';
import { BuilderState, SurveyTemplate, DataSource, ChannelType } from '../../types';
import { Stepper } from '../common/Stepper';
import { Button } from '../common/Button';
import { Step1Survey } from './Step1Survey';
import { Step2Segment } from './Step2Segment';
import { Step3Trigger } from './Step3Trigger';
import { Step4Frequency } from './Step4Frequency';
import { Step5Review } from './Step5Review';
import { DevicePreview } from './DevicePreview';

export interface BuilderMainProps {
  state: BuilderState;
  onUpdateState: (updates: Partial<BuilderState>) => void;
  templates: SurveyTemplate[];
  dataSources: DataSource[];
  onOpenQuestionDrawer: (template: SurveyTemplate) => void;
  onCancel: () => void;
  onActivate: () => void;
  onViewAnalytics: () => void;
  onNewCampaign: () => void;
}

export const BuilderMain: React.FC<BuilderMainProps> = ({
  state,
  onUpdateState,
  templates,
  dataSources,
  onOpenQuestionDrawer,
  onCancel,
  onActivate,
  onViewAnalytics,
  onNewCampaign,
}) => {
  const [rightPaneTab, setRightPaneTab] = useState<'summary' | 'preview'>('summary');

  const steps = [
    { n: 1, label: 'Survey', note: 'Channel & content' },
    { n: 2, label: 'Customer segment', note: 'Who receives it' },
    { n: 3, label: 'Trigger', note: 'What starts a send' },
    { n: 4, label: 'Frequency', note: 'How often' },
    { n: 5, label: 'Review', note: 'Check and activate' },
  ];

  const currentTmpl = templates.find((t) => t.id === state.tmpl) || templates[0];
  const currentSrc = dataSources.find((d) => d.id === state.source) || dataSources[0];

  const handleNext = () => {
    if (state.step < 5) {
      onUpdateState({ step: state.step + 1 });
    }
  };

  const handleBack = () => {
    if (state.step > 1) {
      onUpdateState({ step: state.step - 1 });
    }
  };

  const channelLabel = {
    sms: 'SMS Text Message',
    whatsapp: 'WhatsApp Business',
    web: 'Website On-Site Widget',
    app: 'In-App Mobile Prompt',
    email: 'Email Feedback',
  }[state.channel] || 'SMS Text Message';

  const triggerLabel = state.channel === 'web' || state.channel === 'app'
    ? 'On-site behaviour'
    : `${state.trigDelay} days after purchase`;

  const recipientsCount = state.volumeMode === 'sample'
    ? Math.round(9840 * (Number(state.samplePct) / 100)).toLocaleString()
    : Number(state.fixedN).toLocaleString();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Top Stepper Card */}
      <div
        style={{
          backgroundColor: 'var(--sf-card-bg)',
          border: '1px solid var(--sf-card-border)',
          borderRadius: 'var(--sf-radius-lg)',
          padding: '20px 32px',
          boxShadow: 'var(--sf-shadow-xs)',
        }}
      >
        <Stepper
          steps={steps}
          currentStep={state.step}
          onStepClick={(step) => onUpdateState({ step })}
        />
      </div>

      {/* Main Content + Right Rail Layout */}
      <div style={{ display: 'flex', gap: '28px', alignItems: 'flex-start' }}>
        {/* Step Content Form */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {state.step === 1 && (
            <Step1Survey
              selectedChannel={state.channel}
              onSelectChannel={(channel: ChannelType) => onUpdateState({ channel })}
              selectedTemplate={state.tmpl}
              onSelectTemplate={(tmpl: string) => onUpdateState({ tmpl })}
              templates={templates}
              onOpenQuestionDrawer={onOpenQuestionDrawer}
            />
          )}

          {state.step === 2 && (
            <Step2Segment
              dataSources={dataSources}
              selectedSource={state.source}
              onSelectSource={(source: string) => onUpdateState({ source })}
              groups={state.groups}
              onUpdateGroups={(groups) => onUpdateState({ groups })}
            />
          )}

          {state.step === 3 && (
            <Step3Trigger
              channel={state.channel}
              trigMode={state.trigMode}
              onTrigMode={(trigMode) => onUpdateState({ trigMode })}
              trigDelay={state.trigDelay}
              onTrigDelay={(trigDelay) => onUpdateState({ trigDelay })}
              trigStart={state.trigStart}
              onTrigStart={(trigStart) => onUpdateState({ trigStart })}
              onsite={state.onsite}
              onUpdateOnsite={(onsite) => onUpdateState({ onsite })}
              placement={state.placement.web}
              onSelectPlacement={(webPlacement) =>
                onUpdateState({ placement: { ...state.placement, web: webPlacement } })
              }
            />
          )}

          {state.step === 4 && (
            <Step4Frequency
              channel={state.channel}
              volumeMode={state.volumeMode}
              onVolumeMode={(volumeMode) => onUpdateState({ volumeMode })}
              samplePct={state.samplePct}
              onSamplePct={(samplePct) => onUpdateState({ samplePct })}
              fixedN={state.fixedN}
              onFixedN={(fixedN) => onUpdateState({ fixedN })}
              quotaEnabled={state.quotaEnabled}
              onToggleQuota={(quotaEnabled) => onUpdateState({ quotaEnabled })}
              quotaN={state.quotaN}
              onQuotaN={(quotaN) => onUpdateState({ quotaN })}
              cooldown={state.cooldown}
              onUpdateCooldown={(cooldown) => onUpdateState({ cooldown })}
              lifetimeCap={state.lifetimeCap}
              onUpdateLifetimeCap={(lifetimeCap) => onUpdateState({ lifetimeCap })}
              suppressAfterResponse={state.suppressAfterResponse}
              onUpdateSuppress={(suppressAfterResponse) =>
                onUpdateState({ suppressAfterResponse })
              }
            />
          )}

          {state.step === 5 && (
            <Step5Review
              state={state}
              templates={templates}
              dataSources={dataSources}
              onGoToStep={(step) => onUpdateState({ step })}
              onActivateCampaign={onActivate}
              onViewAnalytics={onViewAnalytics}
              onNewCampaign={onNewCampaign}
            />
          )}

          {/* Sticky Bottom Action Bar */}
          <div
            style={{
              position: 'sticky',
              bottom: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '16px 24px',
              marginTop: '32px',
              backgroundColor: 'var(--sf-card-bg)',
              border: '1px solid var(--sf-card-border)',
              borderRadius: 'var(--sf-radius-lg)',
              boxShadow: 'var(--sf-shadow-md)',
              zIndex: 30,
            }}
          >
            <div>
              <Button variant="ghost" onClick={onCancel}>
                Discard draft
              </Button>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <Button variant="ghost" icon={<Save size={16} />} onClick={onCancel}>
                Save as draft
              </Button>

              {state.step > 1 && (
                <Button variant="secondary" icon={<ArrowLeft size={16} />} onClick={handleBack}>
                  Back
                </Button>
              )}

              {state.step < 5 ? (
                <Button
                  variant="primary"
                  icon={<ArrowRight size={16} />}
                  iconPosition="right"
                  onClick={handleNext}
                >
                  Continue
                </Button>
              ) : (
                <Button
                  variant="primary"
                  icon={<CheckCircle2 size={16} />}
                  onClick={onActivate}
                >
                  {state.activateWhen === 'scheduled' ? 'Schedule campaign' : 'Activate campaign'}
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Right Rail: Campaign Summary & Live Simulator */}
        <aside
          aria-label="Campaign summary and preview"
          style={{
            width: '320px',
            flexShrink: 0,
            position: 'sticky',
            top: '20px',
            alignSelf: 'start',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          {/* Mode Switcher */}
          <div
            style={{
              display: 'flex',
              backgroundColor: 'var(--sf-card-bg)',
              border: '1px solid var(--sf-border)',
              borderRadius: 'var(--sf-radius)',
              padding: '2px',
            }}
          >
            <button
              type="button"
              onClick={() => setRightPaneTab('summary')}
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                padding: '6px 10px',
                borderRadius: 'var(--sf-radius-xs)',
                border: 'none',
                backgroundColor: rightPaneTab === 'summary' ? 'var(--sf-primary)' : 'transparent',
                color: rightPaneTab === 'summary' ? '#ffffff' : 'var(--sf-foreground-secondary)',
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all var(--sf-transition-fast)',
              }}
            >
              <FileText size={14} /> Campaign summary
            </button>

            <button
              type="button"
              onClick={() => setRightPaneTab('preview')}
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                padding: '6px 10px',
                borderRadius: 'var(--sf-radius-xs)',
                border: 'none',
                backgroundColor: rightPaneTab === 'preview' ? 'var(--sf-primary)' : 'transparent',
                color: rightPaneTab === 'preview' ? '#ffffff' : 'var(--sf-foreground-secondary)',
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all var(--sf-transition-fast)',
              }}
            >
              <Eye size={14} /> Device preview
            </button>
          </div>

          {rightPaneTab === 'summary' ? (
            /* Authentic Right Sticky Summary Card */
            <div
              style={{
                background: 'var(--sf-card-bg)',
                border: '1px solid var(--sf-card-border)',
                borderRadius: 'var(--sf-radius-lg)',
                boxShadow: 'var(--sf-shadow-xs)',
                padding: '24px',
              }}
            >
              <div style={{ fontSize: '18px', fontWeight: 600, lineHeight: 1.5, color: 'var(--sf-foreground)' }}>
                Campaign summary
              </div>
              <p style={{ fontSize: '12px', color: 'var(--sf-foreground-muted)', lineHeight: 1.5, margin: '4px 0 16px' }}>
                What this campaign will send.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {/* Channel */}
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', padding: '12px 0', borderTop: '1px solid var(--sf-border)' }}>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '12px', color: 'var(--sf-foreground-muted)' }}>Channel</div>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--sf-foreground)', marginTop: '2px' }}>{channelLabel}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onUpdateState({ step: 1 })}
                    style={{ background: 'transparent', border: 'none', color: 'var(--sf-primary)', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}
                  >
                    Edit
                  </button>
                </div>

                {/* Survey */}
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', padding: '12px 0', borderTop: '1px solid var(--sf-border)' }}>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '12px', color: 'var(--sf-foreground-muted)' }}>Survey</div>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--sf-foreground)', marginTop: '2px' }}>{currentTmpl.name}</div>
                    <div style={{ fontSize: '11px', color: 'var(--sf-foreground-muted)' }}>{currentTmpl.q} questions</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onUpdateState({ step: 1 })}
                    style={{ background: 'transparent', border: 'none', color: 'var(--sf-primary)', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}
                  >
                    Edit
                  </button>
                </div>

                {/* Source & Segment */}
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', padding: '12px 0', borderTop: '1px solid var(--sf-border)' }}>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '12px', color: 'var(--sf-foreground-muted)' }}>Customer segment</div>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--sf-foreground)', marginTop: '2px' }}>{currentSrc.name}</div>
                    <div style={{ fontSize: '11px', color: 'var(--sf-foreground-muted)' }}>9,840 contactable</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onUpdateState({ step: 2 })}
                    style={{ background: 'transparent', border: 'none', color: 'var(--sf-primary)', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}
                  >
                    Edit
                  </button>
                </div>

                {/* Trigger */}
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', padding: '12px 0', borderTop: '1px solid var(--sf-border)' }}>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '12px', color: 'var(--sf-foreground-muted)' }}>Trigger</div>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--sf-foreground)', marginTop: '2px' }}>{triggerLabel}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onUpdateState({ step: 3 })}
                    style={{ background: 'transparent', border: 'none', color: 'var(--sf-primary)', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}
                  >
                    Edit
                  </button>
                </div>

                {/* Volume & Frequency */}
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', padding: '12px 0', borderTop: '1px solid var(--sf-border)' }}>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '12px', color: 'var(--sf-foreground-muted)' }}>Recipients / Reach</div>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--sf-foreground)', marginTop: '2px' }}>{recipientsCount} recipients</div>
                    <div style={{ fontSize: '11px', color: 'var(--sf-foreground-muted)' }}>
                      Cooldown: {state.cooldown.enabled ? `${state.cooldown.days}d` : 'Off'}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onUpdateState({ step: 4 })}
                    style={{ background: 'transparent', border: 'none', color: 'var(--sf-primary)', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}
                  >
                    Edit
                  </button>
                </div>
              </div>

              <div
                style={{
                  marginTop: '16px',
                  paddingTop: '16px',
                  borderTop: '1px solid var(--sf-border)',
                  fontSize: '11px',
                  color: 'var(--sf-foreground-muted)',
                  lineHeight: 1.5,
                }}
              >
                Customer contact details stay masked. Customers without marketing consent are excluded from every send.
              </div>
            </div>
          ) : (
            /* Live Device Simulator */
            <DevicePreview
              channel={state.channel}
              template={currentTmpl}
              placement={state.placement.web}
            />
          )}
        </aside>
      </div>
    </div>
  );
};
