import React from 'react';
import { Shield, PoundSterling, Users, Sliders, BatteryCharging, AlertTriangle } from 'lucide-react';
import { ChannelType } from '../../types';
import { Input } from '../common/Input';
import { Switch } from '../common/Switch';
import { Card } from '../common/Card';

export interface Step4FrequencyProps {
  channel: ChannelType | null;
  volumeMode: 'sample' | 'fixed';
  onVolumeMode: (mode: 'sample' | 'fixed') => void;
  samplePct: string;
  onSamplePct: (pct: string) => void;
  fixedN: string;
  onFixedN: (n: string) => void;
  quotaEnabled: boolean;
  onToggleQuota: (enabled: boolean) => void;
  quotaN: string;
  onQuotaN: (n: string) => void;
  cooldown: { enabled: boolean; days: string };
  onUpdateCooldown: (val: { enabled: boolean; days: string }) => void;
  lifetimeCap: { enabled: boolean; n: string; period: string };
  onUpdateLifetimeCap: (val: { enabled: boolean; n: string; period: string }) => void;
  suppressAfterResponse: { enabled: boolean; days: string };
  onUpdateSuppress: (val: { enabled: boolean; days: string }) => void;
}

export const Step4Frequency: React.FC<Step4FrequencyProps> = ({
  channel,
  volumeMode,
  onVolumeMode,
  samplePct,
  onSamplePct,
  fixedN,
  onFixedN,
  quotaEnabled,
  onToggleQuota,
  quotaN,
  onQuotaN,
  cooldown,
  onUpdateCooldown,
  lifetimeCap,
  onUpdateLifetimeCap,
  suppressAfterResponse,
  onUpdateSuppress,
}) => {
  const totalAudience = 9840;
  const sampleNum = Math.min(100, Math.max(0, parseFloat(samplePct) || 0));
  const estimatedRecipients =
    volumeMode === 'sample'
      ? Math.round((totalAudience * sampleNum) / 100)
      : Math.min(totalAudience, parseInt(fixedN, 10) || 0);

  const isSMS = channel === 'sms';
  const estimatedCost = (estimatedRecipients * 0.038).toFixed(2);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {/* 1. Volume & Sampling */}
      <div>
        <div style={{ marginBottom: '16px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
            1. Campaign Volume & Sampling
          </h3>
          <p style={{ fontSize: '13px', color: 'var(--sf-foreground-secondary)', marginTop: '4px' }}>
            Control how many contactable customers receive this survey.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', marginBottom: '16px' }}>
          <Card
            selected={volumeMode === 'sample'}
            hoverable
            onClick={() => onVolumeMode('sample')}
            style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
          >
            <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
              Percentage Sample
            </div>
            <p style={{ fontSize: '13px', color: 'var(--sf-foreground-secondary)' }}>
              Distribute evenly across a percentage of all matching customers.
            </p>
          </Card>

          <Card
            selected={volumeMode === 'fixed'}
            hoverable
            onClick={() => onVolumeMode('fixed')}
            style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
          >
            <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
              Fixed Recipient Target
            </div>
            <p style={{ fontSize: '13px', color: 'var(--sf-foreground-secondary)' }}>
              Cap sending at a precise maximum number of recipients.
            </p>
          </Card>
        </div>

        {/* Inputs */}
        <div
          style={{
            backgroundColor: 'var(--sf-card-bg)',
            border: '1px solid var(--sf-card-border)',
            borderRadius: 'var(--sf-radius-lg)',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}
        >
          {volumeMode === 'sample' ? (
            <div style={{ maxWidth: '300px' }}>
              <Input
                label="Sample Percentage (%)"
                type="number"
                min="1"
                max="100"
                value={samplePct}
                onChange={(e) => onSamplePct(e.target.value)}
                hint={`100% delivers to all ${totalAudience.toLocaleString()} contactable customers.`}
              />
            </div>
          ) : (
            <div style={{ maxWidth: '300px' }}>
              <Input
                label="Fixed Recipient Limit"
                type="number"
                min="1"
                max={totalAudience}
                value={fixedN}
                onChange={(e) => onFixedN(e.target.value)}
                placeholder="e.g. 2000"
                hint={`Up to ${totalAudience.toLocaleString()} contactable customers available.`}
              />
            </div>
          )}

          {/* Projection Banner */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '14px 18px',
              backgroundColor: 'var(--sf-primary-subtle)',
              borderRadius: 'var(--sf-radius)',
              border: '1px solid var(--sf-primary-muted)',
              flexWrap: 'wrap',
              gap: '12px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Users size={20} color="var(--sf-primary)" />
              <div>
                <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--sf-brand-700)' }}>
                  Estimated Audience: {estimatedRecipients.toLocaleString()} Recipients
                </span>
                <div style={{ fontSize: '12px', color: 'var(--sf-brand-600)' }}>
                  From a pool of {totalAudience.toLocaleString()} verified consented customers.
                </div>
              </div>
            </div>

            {isSMS && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: 700, color: 'var(--sf-brand-800)' }}>
                <PoundSterling size={16} />
                <span>Est. Carrier Cost: £{estimatedCost}</span>
                <span style={{ fontSize: '11px', fontWeight: 500, color: 'var(--sf-foreground-muted)' }}>(£0.038 / SMS)</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 2. Response Quota */}
      <div>
        <div style={{ marginBottom: '16px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
            2. Response Quota
          </h3>
          <p style={{ fontSize: '13px', color: 'var(--sf-foreground-secondary)', marginTop: '4px' }}>
            Automatically pause campaign invitations once your desired sample size is achieved.
          </p>
        </div>

        <div
          style={{
            backgroundColor: 'var(--sf-card-bg)',
            border: '1px solid var(--sf-card-border)',
            borderRadius: 'var(--sf-radius-lg)',
            padding: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          <Switch
            checked={quotaEnabled}
            onChange={onToggleQuota}
            label="Enable Response Quota"
            desc="Campaign stops sending as soon as target response count is reached."
          />
          {quotaEnabled && (
            <div style={{ width: '180px' }}>
              <Input
                label="Stop at responses"
                type="number"
                value={quotaN}
                onChange={(e) => onQuotaN(e.target.value)}
                placeholder="e.g. 500"
              />
            </div>
          )}
        </div>
      </div>

      {/* 3. Fatigue & Frequency Guardrails */}
      <div>
        <div style={{ marginBottom: '16px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
            3. Customer Fatigue & Over-Surveying Guardrails
          </h3>
          <p style={{ fontSize: '13px', color: 'var(--sf-foreground-secondary)', marginTop: '4px' }}>
            Protect customer goodwill by ensuring no individual receives surveys too frequently.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Cooldown */}
          <div
            style={{
              backgroundColor: 'var(--sf-card-bg)',
              border: '1px solid var(--sf-card-border)',
              borderRadius: 'var(--sf-radius-lg)',
              padding: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
            }}
          >
            <Switch
              checked={cooldown.enabled}
              onChange={(val) => onUpdateCooldown({ ...cooldown, enabled: val })}
              label="Recipient Cooldown Period"
              desc="Do not resend any survey to the same customer within N days."
            />
            {cooldown.enabled && (
              <div style={{ width: '160px' }}>
                <Input
                  label="Cooldown (Days)"
                  type="number"
                  value={cooldown.days}
                  onChange={(e) => onUpdateCooldown({ ...cooldown, days: e.target.value })}
                />
              </div>
            )}
          </div>

          {/* Lifetime Rolling Cap */}
          <div
            style={{
              backgroundColor: 'var(--sf-card-bg)',
              border: '1px solid var(--sf-card-border)',
              borderRadius: 'var(--sf-radius-lg)',
              padding: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
            }}
          >
            <Switch
              checked={lifetimeCap.enabled}
              onChange={(val) => onUpdateLifetimeCap({ ...lifetimeCap, enabled: val })}
              label="Rolling Period Survey Cap"
              desc="Limit total number of surveys sent to any single customer over a rolling time window."
            />
            {lifetimeCap.enabled && (
              <div style={{ display: 'flex', gap: '12px', width: '280px' }}>
                <Input
                  label="Max Surveys"
                  type="number"
                  value={lifetimeCap.n}
                  onChange={(e) => onUpdateLifetimeCap({ ...lifetimeCap, n: e.target.value })}
                />
                <Input
                  label="In Days"
                  type="number"
                  value={lifetimeCap.period}
                  onChange={(e) => onUpdateLifetimeCap({ ...lifetimeCap, period: e.target.value })}
                />
              </div>
            )}
          </div>

          {/* Suppress after response */}
          <div
            style={{
              backgroundColor: 'var(--sf-card-bg)',
              border: '1px solid var(--sf-card-border)',
              borderRadius: 'var(--sf-radius-lg)',
              padding: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
            }}
          >
            <Switch
              checked={suppressAfterResponse.enabled}
              onChange={(val) => onUpdateSuppress({ ...suppressAfterResponse, enabled: val })}
              label="Suppress After Completed Response"
              desc="Pause sending additional requests for N days after a customer submits feedback."
            />
            {suppressAfterResponse.enabled && (
              <div style={{ width: '160px' }}>
                <Input
                  label="Suppress for (Days)"
                  type="number"
                  value={suppressAfterResponse.days}
                  onChange={(e) => onUpdateSuppress({ ...suppressAfterResponse, days: e.target.value })}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
