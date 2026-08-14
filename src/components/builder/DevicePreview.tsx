import React, { useState } from 'react';
import { Star, Smartphone, Laptop, X, Send } from 'lucide-react';
import { ChannelType, SurveyTemplate } from '../../types';

export interface DevicePreviewProps {
  channel: ChannelType | null;
  template: SurveyTemplate | null;
  placement: string;
}

export const DevicePreview: React.FC<DevicePreviewProps> = ({
  channel = 'sms',
  template,
  placement = 'bottom',
}) => {
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'mobile'>(
    channel === 'app' || channel === 'sms' || channel === 'whatsapp' ? 'mobile' : 'desktop'
  );
  const [selectedRating, setSelectedRating] = useState<number | null>(4);
  const [submitted, setSubmitted] = useState(false);

  const isMobile = deviceMode === 'mobile';
  const surveyTitle = template ? template.name : 'Post-Visit CSAT Feedback';
  const questions = template?.questions || [
    { id: '1', text: 'How satisfied were you with your visit today?', type: 'rating' as const },
    { id: '2', text: 'Was the store clean and well presented?', type: 'rating' as const },
  ];

  return (
    <div
      style={{
        width: '340px',
        backgroundColor: 'var(--sf-card-bg)',
        border: '1px solid var(--sf-card-border)',
        borderRadius: 'var(--sf-radius-lg)',
        boxShadow: 'var(--sf-shadow-xs)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        flexShrink: 0,
      }}
    >
      {/* Device Toolbar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 16px',
          borderBottom: '1px solid var(--sf-border)',
          backgroundColor: 'var(--sf-background-secondary)',
        }}
      >
        <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--sf-foreground-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Live Preview
        </span>
        <div style={{ display: 'flex', gap: '4px', backgroundColor: 'var(--sf-background-tertiary)', padding: '2px', borderRadius: 'var(--sf-radius)' }}>
          <button
            type="button"
            onClick={() => setDeviceMode('desktop')}
            title="Desktop Browser"
            style={{
              background: !isMobile ? 'var(--sf-card-bg)' : 'transparent',
              border: 'none',
              borderRadius: 'var(--sf-radius-xs)',
              padding: '4px 8px',
              cursor: 'pointer',
              color: !isMobile ? 'var(--sf-primary)' : 'var(--sf-foreground-muted)',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <Laptop size={14} />
          </button>
          <button
            type="button"
            onClick={() => setDeviceMode('mobile')}
            title="Mobile Handset"
            style={{
              background: isMobile ? 'var(--sf-card-bg)' : 'transparent',
              border: 'none',
              borderRadius: 'var(--sf-radius-xs)',
              padding: '4px 8px',
              cursor: 'pointer',
              color: isMobile ? 'var(--sf-primary)' : 'var(--sf-foreground-muted)',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <Smartphone size={14} />
          </button>
        </div>
      </div>

      {/* Simulated Device Viewport */}
      <div
        style={{
          padding: '16px',
          backgroundColor: 'var(--sf-background-tertiary)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '380px',
        }}
      >
        {isMobile ? (
          /* Mobile Phone Mockup */
          <div
            style={{
              width: '240px',
              height: '380px',
              backgroundColor: '#ffffff',
              borderRadius: '28px',
              border: '6px solid #2a2a2a',
              boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            {/* Phone Notch */}
            <div style={{ height: '18px', backgroundColor: '#2a2a2a', width: '90px', margin: '0 auto', borderBottomLeftRadius: '10px', borderBottomRightRadius: '10px' }} />

            {/* Mobile Channel specific UI */}
            {channel === 'sms' ? (
              /* SMS Message screen */
              <div style={{ padding: '12px', flex: 1, backgroundColor: '#f0f0f5', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: '8px' }}>
                <div style={{ fontSize: '11px', textAlign: 'center', color: '#8e8e93', marginBottom: '4px' }}>Today 14:30</div>
                <div style={{ alignSelf: 'flex-start', maxWidth: '88%', backgroundColor: '#e5e5ea', padding: '10px 12px', borderRadius: '16px', borderBottomLeftRadius: '4px', fontSize: '12px', color: '#000000', lineHeight: 1.35 }}>
                  <strong>ServeFirst CX:</strong> Thanks for visiting Marble Arch store! Tap to rate your visit: 
                  <span style={{ color: '#007aff', textDecoration: 'underline', display: 'block', marginTop: '4px' }}>sf.co/r/8kQ2</span>
                  <div style={{ fontSize: '10px', color: '#8e8e93', marginTop: '4px' }}>Reply STOP to opt out.</div>
                </div>
              </div>
            ) : channel === 'whatsapp' ? (
              /* WhatsApp message screen */
              <div style={{ padding: '12px', flex: 1, backgroundColor: '#e5ddd5', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: '8px' }}>
                <div style={{ alignSelf: 'flex-start', maxWidth: '90%', backgroundColor: '#ffffff', padding: '10px 12px', borderRadius: '8px', fontSize: '12px', color: '#111', boxShadow: '0 1px 1px rgba(0,0,0,0.1)' }}>
                  <div style={{ fontWeight: 700, color: 'var(--sf-brand-500)', fontSize: '11px', marginBottom: '2px' }}>ServeFirst CX Verified</div>
                  <div>Hi Priya, thanks for visiting us today! How did we do? ⭐</div>
                  <div style={{ marginTop: '8px', borderTop: '1px solid #eee', paddingTop: '6px', textAlign: 'center', color: '#00a884', fontWeight: 600, fontSize: '11px' }}>
                    Rate Your Experience
                  </div>
                </div>
              </div>
            ) : (
              /* In-App / Mobile Web Survey */
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '12px', position: 'relative', backgroundColor: '#f9f9fb' }}>
                {/* App Content Placeholder */}
                <div style={{ height: '8px', width: '60%', backgroundColor: '#e2e2e8', borderRadius: '4px', marginBottom: '8px' }} />
                <div style={{ height: '40px', width: '100%', backgroundColor: '#ebebf0', borderRadius: '8px', marginBottom: '8px' }} />

                {/* Survey Popup / Bottom Sheet */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: 8,
                    left: 8,
                    right: 8,
                    backgroundColor: '#ffffff',
                    borderRadius: '12px',
                    padding: '12px',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
                    border: '1px solid #e0e0e0',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--sf-brand-500)' }}>{surveyTitle}</span>
                    <X size={12} color="#888" />
                  </div>
                  <p style={{ fontSize: '11px', color: '#333', marginBottom: '8px' }}>{questions[0].text}</p>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '6px', marginBottom: '8px' }}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setSelectedRating(star)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                      >
                        <Star size={16} fill={star <= (selectedRating || 0) ? '#f59e0b' : 'none'} color={star <= (selectedRating || 0) ? '#f59e0b' : '#ccc'} />
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    style={{ width: '100%', backgroundColor: 'var(--sf-brand-500)', color: '#fff', border: 'none', borderRadius: '6px', padding: '6px', fontSize: '11px', fontWeight: 600 }}
                  >
                    Submit Feedback
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Desktop Browser Window Mockup */
          <div
            style={{
              width: '100%',
              height: '320px',
              backgroundColor: '#ffffff',
              borderRadius: '8px',
              border: '1px solid #d0d0d0',
              boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            {/* Chrome Bar */}
            <div style={{ height: '26px', backgroundColor: '#f1f1f4', borderBottom: '1px solid #e2e2e8', display: 'flex', alignItems: 'center', padding: '0 10px', gap: '6px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ff5f56' }} />
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ffbd2e' }} />
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#27c93f' }} />
              <div style={{ flex: 1, margin: '0 12px', height: '16px', backgroundColor: '#ffffff', borderRadius: '4px', border: '1px solid #e0e0e0', fontSize: '9px', color: '#999', display: 'flex', alignItems: 'center', paddingLeft: '6px' }}>
                https://servefirst-client.co.uk/store
              </div>
            </div>

            {/* Simulated Website Content */}
            <div style={{ flex: 1, padding: '16px', backgroundColor: '#fafafc', position: 'relative' }}>
              <div style={{ width: '40%', height: '10px', backgroundColor: '#e0e0e8', borderRadius: '3px', marginBottom: '10px' }} />
              <div style={{ width: '75%', height: '8px', backgroundColor: '#eaeaf0', borderRadius: '3px', marginBottom: '6px' }} />
              <div style={{ width: '60%', height: '8px', backgroundColor: '#eaeaf0', borderRadius: '3px', marginBottom: '16px' }} />

              {/* Positioned Survey Box according to placement prop */}
              <div
                style={{
                  position: 'absolute',
                  ...(placement === 'center'
                    ? { top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '80%' }
                    : placement === 'topbar'
                    ? { top: 0, left: 0, right: 0 }
                    : placement === 'sidebar'
                    ? { top: 0, right: 0, bottom: 0, width: '45%' }
                    : { bottom: 12, right: 12, width: '65%' }),
                  backgroundColor: '#ffffff',
                  borderRadius: '8px',
                  border: '1px solid var(--sf-brand-500)',
                  padding: '12px',
                  boxShadow: '0 6px 20px rgba(0,0,0,0.12)',
                  zIndex: 10,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--sf-brand-500)' }}>
                    {surveyTitle}
                  </span>
                  <X size={12} color="#888" />
                </div>
                <p style={{ fontSize: '11px', color: '#333', marginBottom: '8px' }}>
                  {questions[0].text}
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '6px', marginBottom: '8px' }}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setSelectedRating(star)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                    >
                      <Star size={18} fill={star <= (selectedRating || 0) ? '#f59e0b' : 'none'} color={star <= (selectedRating || 0) ? '#f59e0b' : '#ccc'} />
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  style={{
                    width: '100%',
                    backgroundColor: 'var(--sf-brand-500)',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '6px',
                    fontSize: '11px',
                    fontWeight: 600,
                  }}
                >
                  Send Feedback
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div style={{ padding: '10px 16px', borderTop: '1px solid var(--sf-border)', fontSize: '11px', color: 'var(--sf-foreground-muted)', display: 'flex', justifyContent: 'space-between' }}>
        <span>Channel: <strong style={{ color: 'var(--sf-foreground)' }}>{channel ? channel.toUpperCase() : 'SMS'}</strong></span>
        <span>Placement: <strong style={{ color: 'var(--sf-foreground)' }}>{placement}</strong></span>
      </div>
    </div>
  );
};
