import React, { useState } from 'react';
import {
  CheckCircle,
  AlertTriangle,
  Clock,
  Edit3,
  Calendar,
  Rocket,
  ShieldCheck,
  Send,
} from 'lucide-react';
import { BuilderState, SurveyTemplate, DataSource } from '../../types';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { Card } from '../common/Card';
import { Input } from '../common/Input';
import { Modal } from '../common/Modal';

export interface Step5ReviewProps {
  state: BuilderState;
  templates: SurveyTemplate[];
  dataSources: DataSource[];
  onGoToStep: (step: number) => void;
  onActivateCampaign: () => void;
  onViewAnalytics: () => void;
  onNewCampaign: () => void;
}

export const Step5Review: React.FC<Step5ReviewProps> = ({
  state,
  templates,
  dataSources,
  onGoToStep,
  onActivateCampaign,
  onViewAnalytics,
  onNewCampaign,
}) => {
  const [activateOption, setActivateOption] = useState<'now' | 'scheduled'>(state.activateWhen);
  const [schedDate, setSchedDate] = useState(state.activateDate || '2026-09-01');
  const [schedTime, setSchedTime] = useState(state.activateTime || '09:00');
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [isActivating, setIsActivating] = useState(false);

  const selectedTmpl = templates.find((t) => t.id === state.tmpl) || templates[0];
  const selectedDs = dataSources.find((d) => d.id === state.source) || dataSources[0];

  const totalAudience = 9840;
  const sampleNum = Math.min(100, Math.max(0, parseFloat(state.samplePct) || 100));
  const estimatedRecipients =
    state.volumeMode === 'sample'
      ? Math.round((totalAudience * sampleNum) / 100)
      : Math.min(totalAudience, parseInt(state.fixedN, 10) || totalAudience);

  const checks = [
    {
      title: 'Survey Questionnaire Configured',
      detail: `${selectedTmpl.name} (${selectedTmpl.q} questions) configured for ${(state.channel || 'SMS').toUpperCase()}`,
      status: 'ready',
      tone: 'success' as const,
      icon: <CheckCircle size={18} color="var(--sf-color-success)" />,
    },
    {
      title: 'Target Audience Resolved',
      detail: `${estimatedRecipients.toLocaleString()} contactable customers identified from ${selectedDs.name}`,
      status: 'ready',
      tone: 'success' as const,
      icon: <CheckCircle size={18} color="var(--sf-color-success)" />,
    },
    {
      title: 'Privacy & Consent Protection',
      detail: '2,460 customers without explicit marketing consent will be automatically excluded.',
      status: 'notice',
      tone: 'warning' as const,
      icon: <AlertTriangle size={18} color="#eab308" />,
      action: 'Review segment',
      onAction: () => onGoToStep(2),
    },
    {
      title: 'Fatigue & Cooldown Guardrails',
      detail: state.cooldown.enabled
        ? `${state.cooldown.days}-day cooldown active. Fatigue caps enforced.`
        : 'Cooldown protection disabled.',
      status: 'ready',
      tone: 'success' as const,
      icon: <CheckCircle size={18} color="var(--sf-color-success)" />,
    },
  ];

  const handleConfirmActivation = () => {
    setIsActivating(true);
    setTimeout(() => {
      setIsActivating(false);
      setShowConfirmModal(true);
    }, 600);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {/* 1. Automated Verification Gates */}
      <div>
        <div style={{ marginBottom: '16px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
            1. Automated Pre-Flight Verification
          </h3>
          <p style={{ fontSize: '13px', color: 'var(--sf-foreground-secondary)', marginTop: '4px' }}>
            ServeFirst validation engine verifies delivery endpoints, question caps, and data consent before launch.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {checks.map((chk, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '16px 20px',
                backgroundColor: 'var(--sf-card-bg)',
                border: '1px solid var(--sf-card-border)',
                borderRadius: 'var(--sf-radius-lg)',
                gap: '16px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: 'var(--sf-radius)',
                    backgroundColor: chk.tone === 'success' ? 'var(--sf-color-success-subtle)' : 'var(--sf-color-warning-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {chk.icon}
                </div>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
                    {chk.title}
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--sf-foreground-secondary)', marginTop: '2px' }}>
                    {chk.detail}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Badge variant={chk.tone}>
                  {chk.status.toUpperCase()}
                </Badge>
                {chk.action && (
                  <Button variant="ghost" size="sm" onClick={chk.onAction}>
                    {chk.action}
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Configuration Summary Grid */}
      <div>
        <div style={{ marginBottom: '16px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
            2. Campaign Configuration Summary
          </h3>
          <p style={{ fontSize: '13px', color: 'var(--sf-foreground-secondary)', marginTop: '4px' }}>
            Click any section header or edit button to make adjustments before launching.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
          {/* Card 1 */}
          <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
                1. Channel & Survey
              </span>
              <button
                type="button"
                onClick={() => onGoToStep(1)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--sf-primary)' }}
              >
                <Edit3 size={14} />
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px' }}>
              <div><strong style={{ color: 'var(--sf-foreground-muted)' }}>Channel:</strong> {(state.channel || 'SMS').toUpperCase()}</div>
              <div><strong style={{ color: 'var(--sf-foreground-muted)' }}>Survey:</strong> {selectedTmpl.name}</div>
              <div><strong style={{ color: 'var(--sf-foreground-muted)' }}>Length:</strong> {selectedTmpl.q} questions ({selectedTmpl.time})</div>
            </div>
          </Card>

          {/* Card 2 */}
          <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
                2. Audience & Data
              </span>
              <button
                type="button"
                onClick={() => onGoToStep(2)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--sf-primary)' }}
              >
                <Edit3 size={14} />
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px' }}>
              <div><strong style={{ color: 'var(--sf-foreground-muted)' }}>Feed:</strong> {selectedDs.name}</div>
              <div><strong style={{ color: 'var(--sf-foreground-muted)' }}>Filters:</strong> {state.groups[0]?.rows?.length || 3} match conditions</div>
              <div><strong style={{ color: 'var(--sf-foreground-muted)' }}>Contactable:</strong> 9,840 verified customers</div>
            </div>
          </Card>

          {/* Card 3 */}
          <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
                3. Trigger Rules
              </span>
              <button
                type="button"
                onClick={() => onGoToStep(3)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--sf-primary)' }}
              >
                <Edit3 size={14} />
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px' }}>
              <div><strong style={{ color: 'var(--sf-foreground-muted)' }}>Mode:</strong> {state.trigMode}</div>
              <div><strong style={{ color: 'var(--sf-foreground-muted)' }}>Delay:</strong> {state.trigDelay} days after visit</div>
              <div><strong style={{ color: 'var(--sf-foreground-muted)' }}>Starts:</strong> {state.trigStart}</div>
            </div>
          </Card>

          {/* Card 4 */}
          <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
                4. Guardrails
              </span>
              <button
                type="button"
                onClick={() => onGoToStep(4)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--sf-primary)' }}
              >
                <Edit3 size={14} />
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px' }}>
              <div><strong style={{ color: 'var(--sf-foreground-muted)' }}>Recipients:</strong> {estimatedRecipients.toLocaleString()} ({state.samplePct}%)</div>
              <div><strong style={{ color: 'var(--sf-foreground-muted)' }}>Cooldown:</strong> {state.cooldown.enabled ? `${state.cooldown.days} days` : 'Off'}</div>
              <div><strong style={{ color: 'var(--sf-foreground-muted)' }}>Quota:</strong> {state.quotaEnabled ? `${state.quotaN} responses` : 'Unlimited'}</div>
            </div>
          </Card>
        </div>
      </div>

      {/* 3. Activation Timing & Launch Button */}
      <div
        style={{
          backgroundColor: 'var(--sf-card-bg)',
          border: '2px solid var(--sf-primary)',
          borderRadius: 'var(--sf-radius-lg)',
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
        }}
      >
        <div>
          <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
            3. Choose Launch Timing
          </h3>
          <p style={{ fontSize: '13px', color: 'var(--sf-foreground-secondary)', marginTop: '4px' }}>
            Select whether to activate this campaign immediately or schedule it for a future timestamp.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
          <Card
            selected={activateOption === 'now'}
            hoverable
            onClick={() => setActivateOption('now')}
            style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Rocket size={18} color="var(--sf-primary)" />
              <span style={{ fontSize: '15px', fontWeight: 700 }}>Activate Immediately</span>
            </div>
            <p style={{ fontSize: '12px', color: 'var(--sf-foreground-secondary)' }}>
              Campaign rules and triggers become active right away. First batch sends today.
            </p>
          </Card>

          <Card
            selected={activateOption === 'scheduled'}
            hoverable
            onClick={() => setActivateOption('scheduled')}
            style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Calendar size={18} color="#2563eb" />
              <span style={{ fontSize: '15px', fontWeight: 700 }}>Schedule for Future Date</span>
            </div>
            <p style={{ fontSize: '12px', color: 'var(--sf-foreground-secondary)' }}>
              Campaign will stay in 'Scheduled' state until the designated activation time.
            </p>
          </Card>
        </div>

        {activateOption === 'scheduled' && (
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', paddingTop: '8px' }}>
            <div style={{ width: '200px' }}>
              <Input
                label="Activation Date"
                type="date"
                value={schedDate}
                onChange={(e) => setSchedDate(e.target.value)}
              />
            </div>
            <div style={{ width: '160px' }}>
              <Input
                label="Activation Time"
                type="time"
                value={schedTime}
                onChange={(e) => setSchedTime(e.target.value)}
              />
            </div>
          </div>
        )}

        <div style={{ borderTop: '1px solid var(--sf-border)', paddingTop: '16px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
          <Button
            variant="primary"
            size="lg"
            icon={<Rocket size={18} />}
            loading={isActivating}
            onClick={handleConfirmActivation}
          >
            {activateOption === 'scheduled' ? 'Schedule Campaign Launch' : 'Activate Campaign Now'}
          </Button>
        </div>
      </div>

      {/* Confirmation Modal */}
      <Modal
        isOpen={showConfirmModal}
        onClose={() => {
          setShowConfirmModal(false);
          onActivateCampaign();
        }}
        title={activateOption === 'scheduled' ? 'Campaign Successfully Scheduled!' : 'Campaign is Live! 🎉'}
        subtitle={
          activateOption === 'scheduled'
            ? `Your campaign is queued to go live on ${schedDate} at ${schedTime}.`
            : 'All trigger rules and delivery connections are now live.'
        }
        footer={
          <>
            <Button
              variant="secondary"
              onClick={() => {
                setShowConfirmModal(false);
                onViewAnalytics();
              }}
            >
              View Analytics
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setShowConfirmModal(false);
                onActivateCampaign();
              }}
            >
              Back to Campaigns List
            </Button>
          </>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', padding: '8px 0' }}>
          <div
            style={{
              padding: '16px',
              backgroundColor: 'var(--sf-primary-subtle)',
              borderRadius: 'var(--sf-radius)',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              fontSize: '13px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--sf-foreground-muted)' }}>Campaign:</span>
              <strong style={{ color: 'var(--sf-foreground)' }}>{selectedTmpl.name} (UK)</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--sf-foreground-muted)' }}>Delivery Channel:</span>
              <strong style={{ color: 'var(--sf-foreground)' }}>{(state.channel || 'SMS').toUpperCase()}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--sf-foreground-muted)' }}>Target Audience:</span>
              <strong style={{ color: 'var(--sf-foreground)' }}>{estimatedRecipients.toLocaleString()} Customers</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--sf-foreground-muted)' }}>Status:</span>
              <Badge variant="success">
                {activateOption === 'scheduled' ? 'Scheduled' : 'Live & Active'}
              </Badge>
            </div>
          </div>

          <p style={{ fontSize: '13px', color: 'var(--sf-foreground-secondary)', lineHeight: 1.4 }}>
            Customer response rates, sentiment scores, and CSAT distributions will appear in your live analytics dashboard as soon as the first responses are collected.
          </p>
        </div>
      </Modal>
    </div>
  );
};
