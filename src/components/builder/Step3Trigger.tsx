import React from 'react';
import { Clock, Zap, RefreshCw, Layers, Layout, Monitor } from 'lucide-react';
import { ChannelType, OnsiteTriggers } from '../../types';
import { Input } from '../common/Input';
import { Switch } from '../common/Switch';
import { Card } from '../common/Card';

export interface Step3TriggerProps {
  channel: ChannelType | null;
  trigMode: 'recurring' | 'once' | 'refresh';
  onTrigMode: (mode: 'recurring' | 'once' | 'refresh') => void;
  trigDelay: string;
  onTrigDelay: (delay: string) => void;
  trigStart: string;
  onTrigStart: (start: string) => void;
  onsite: OnsiteTriggers;
  onUpdateOnsite: (onsite: OnsiteTriggers) => void;
  placement: string;
  onSelectPlacement: (placement: string) => void;
}

export const Step3Trigger: React.FC<Step3TriggerProps> = ({
  channel,
  trigMode,
  onTrigMode,
  trigDelay,
  onTrigDelay,
  trigStart,
  onTrigStart,
  onsite,
  onUpdateOnsite,
  placement,
  onSelectPlacement,
}) => {
  const isOnsite = channel === 'web' || channel === 'app';

  const trigModes = [
    {
      id: 'recurring' as const,
      title: 'Recurring Continuous Schedule',
      desc: 'Send automatically each day as customers meet your visit criteria and time delay.',
      icon: <Clock size={20} color="var(--sf-primary)" />,
    },
    {
      id: 'once' as const,
      title: 'One-off Targeted Send',
      desc: 'Send a single batch broadcast to all customers currently matching today.',
      icon: <Zap size={20} color="#ea580c" />,
    },
    {
      id: 'refresh' as const,
      title: 'After Data Source Sync',
      desc: 'Trigger new survey deliveries immediately after each hourly/daily database refresh.',
      icon: <RefreshCw size={20} color="#16a34a" />,
    },
  ];

  const placements = [
    {
      id: 'bottom',
      title: 'Bottom Slide-in',
      desc: 'Corner panel anchored at bottom-right. Least interruptive to ongoing tasks.',
      slot: { bottom: '4px', right: '4px', width: '45%', height: '40%' },
    },
    {
      id: 'center',
      title: 'Center Modal Dialog',
      desc: 'Focused card overlay with page dimming. Highest visibility & completion.',
      slot: { top: '25%', bottom: '25%', left: '20%', right: '20%' },
    },
    {
      id: 'topbar',
      title: 'Top Notification Bar',
      desc: 'Full-width strip pinned above the header navigation.',
      slot: { top: '4px', left: '4px', right: '4px', height: '24%' },
    },
    {
      id: 'sidebar',
      title: 'Sidebar Drawer',
      desc: 'Vertical sheet sliding in from the right edge with detailed questions.',
      slot: { top: '4px', bottom: '4px', right: '4px', width: '35%' },
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {!isOnsite ? (
        /* Outbound Messaging Trigger (SMS, WhatsApp, Email) */
        <>
          <div>
            <div style={{ marginBottom: '16px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
                1. Delivery Trigger Mode
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--sf-foreground-secondary)', marginTop: '4px' }}>
                Determine how and when survey invitations are dispatched to eligible customers.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
              {trigModes.map((m) => {
                const isSelected = trigMode === m.id;
                return (
                  <Card
                    key={m.id}
                    selected={isSelected}
                    hoverable
                    onClick={() => onTrigMode(m.id)}
                    style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      {m.icon}
                      <span style={{ fontSize: '15px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
                        {m.title}
                      </span>
                    </div>
                    <p style={{ fontSize: '13px', color: 'var(--sf-foreground-secondary)', lineHeight: 1.4 }}>
                      {m.desc}
                    </p>
                  </Card>
                );
              })}
            </div>
          </div>

          <div>
            <div style={{ marginBottom: '16px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
                2. Timing & Delivery Delay
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--sf-foreground-secondary)', marginTop: '4px' }}>
                Give customers adequate time to experience the product or service before requesting feedback.
              </p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '16px',
                backgroundColor: 'var(--sf-card-bg)',
                padding: '24px',
                borderRadius: 'var(--sf-radius-lg)',
                border: '1px solid var(--sf-card-border)',
              }}
            >
              <Input
                label="Send Delay (Days after visit / purchase)"
                type="number"
                min="0"
                max="90"
                value={trigDelay}
                onChange={(e) => onTrigDelay(e.target.value)}
                hint="Recommended: 1 to 3 days for retail, 7 to 14 days for e-commerce."
              />

              <Input
                label="Campaign Start Date"
                type="date"
                value={trigStart}
                onChange={(e) => onTrigStart(e.target.value)}
                hint="First batch will evaluate and send on or after this date."
              />
            </div>
          </div>
        </>
      ) : (
        /* On-Site Behavior & Placement Triggers (Website / In-App) */
        <>
          <div>
            <div style={{ marginBottom: '16px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
                1. On-Site Behavioral Triggers
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--sf-foreground-secondary)', marginTop: '4px' }}>
                Choose which user actions prompt the CSAT survey to appear during a live session.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Exit Intent */}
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
                  checked={onsite.exitIntent.enabled}
                  onChange={(val) =>
                    onUpdateOnsite({
                      ...onsite,
                      exitIntent: { ...onsite.exitIntent, enabled: val },
                    })
                  }
                  label="Exit Intent Trigger"
                  desc="Detect when user mouse moves towards the top browser bar or tab close button."
                />
                {onsite.exitIntent.enabled && (
                  <div style={{ width: '160px' }}>
                    <Input
                      label="Max times per visit"
                      type="number"
                      value={onsite.exitIntent.n}
                      onChange={(e) =>
                        onUpdateOnsite({
                          ...onsite,
                          exitIntent: { ...onsite.exitIntent, n: e.target.value },
                        })
                      }
                    />
                  </div>
                )}
              </div>

              {/* Time on page */}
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
                  checked={onsite.timeOnPage.enabled}
                  onChange={(val) =>
                    onUpdateOnsite({
                      ...onsite,
                      timeOnPage: { ...onsite.timeOnPage, enabled: val },
                    })
                  }
                  label="Time On Page Threshold"
                  desc="Show survey once the customer has engaged with the page for a specified duration."
                />
                {onsite.timeOnPage.enabled && (
                  <div style={{ width: '160px' }}>
                    <Input
                      label="Seconds on page"
                      type="number"
                      value={onsite.timeOnPage.n}
                      onChange={(e) =>
                        onUpdateOnsite({
                          ...onsite,
                          timeOnPage: { ...onsite.timeOnPage, n: e.target.value },
                        })
                      }
                    />
                  </div>
                )}
              </div>

              {/* After checkout */}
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
                  checked={onsite.afterCheckout.enabled}
                  onChange={(val) =>
                    onUpdateOnsite({
                      ...onsite,
                      afterCheckout: { ...onsite.afterCheckout, enabled: val },
                    })
                  }
                  label="After Checkout Confirmation"
                  desc="Display survey immediately following completed order or booking confirmation."
                />
                {onsite.afterCheckout.enabled && (
                  <div style={{ width: '160px' }}>
                    <Input
                      label="Delay (seconds)"
                      type="number"
                      value={onsite.afterCheckout.n}
                      onChange={(e) =>
                        onUpdateOnsite({
                          ...onsite,
                          afterCheckout: { ...onsite.afterCheckout, n: e.target.value },
                        })
                      }
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          <div>
            <div style={{ marginBottom: '16px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
                2. On-Site Widget Placement
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--sf-foreground-secondary)', marginTop: '4px' }}>
                Select where the survey prompt appears on screen. Watch the live preview on the right.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
              {placements.map((p) => {
                const isSelected = placement === p.id;
                return (
                  <Card
                    key={p.id}
                    selected={isSelected}
                    hoverable
                    onClick={() => onSelectPlacement(p.id)}
                    style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
                  >
                    {/* Diagram Slot Box */}
                    <div
                      style={{
                        height: '64px',
                        backgroundColor: 'var(--sf-background-tertiary)',
                        borderRadius: 'var(--sf-radius)',
                        border: '1px solid var(--sf-border-strong)',
                        position: 'relative',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          position: 'absolute',
                          backgroundColor: 'var(--sf-primary)',
                          borderRadius: '2px',
                          ...p.slot,
                        }}
                      />
                    </div>

                    <div>
                      <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
                        {p.title}
                      </div>
                      <div style={{ fontSize: '12px', color: 'var(--sf-foreground-secondary)', marginTop: '2px', lineHeight: 1.3 }}>
                        {p.desc}
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
