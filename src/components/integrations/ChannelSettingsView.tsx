import React, { useState } from 'react';
import {
  MessageSquare,
  ShieldCheck,
  Send,
  CheckCircle,
  AlertTriangle,
  Clock,
  Key,
  Smartphone,
  Building,
  RefreshCw,
} from 'lucide-react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Input } from '../common/Input';
import { Badge } from '../common/Badge';

export const ChannelSettingsView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'sms' | 'whatsapp'>('sms');

  // Twilio state
  const [accountSid, setAccountSid] = useState('AC7f3c9d21b48e0a5527ff1c6a9b21ee');
  const [authToken, setAuthToken] = useState('••••••••••••••••••••••••');
  const [selectedNumber, setSelectedNumber] = useState('+44 7700 900123');
  const [testNumber, setTestNumber] = useState('+44 7700 900456');
  const [testStatus, setTestStatus] = useState<'idle' | 'sending' | 'delivered'>('idle');

  // WhatsApp state
  const [waPhone, setWaPhone] = useState('+44 7700 900555');
  const [waName, setWaName] = useState('ServeFirst CX');
  const [otpCode, setOtpCode] = useState('');
  const [otpVerified, setOtpVerified] = useState(true);

  const handleSendTestSMS = () => {
    setTestStatus('sending');
    setTimeout(() => {
      setTestStatus('delivered');
    }, 1000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <div>
        <h2 style={{ fontSize: '22px', fontWeight: 800, color: 'var(--sf-foreground)' }}>
          SMS & WhatsApp Messaging Channels
        </h2>
        <p style={{ fontSize: '13px', color: 'var(--sf-foreground-secondary)', marginTop: '2px' }}>
          Connect carrier infrastructure and manage business verification for outbound messaging.
        </p>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--sf-border)', paddingBottom: '8px' }}>
        <button
          type="button"
          onClick={() => setActiveTab('sms')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 16px',
            borderRadius: 'var(--sf-radius)',
            border: 'none',
            backgroundColor: activeTab === 'sms' ? 'var(--sf-primary)' : 'transparent',
            color: activeTab === 'sms' ? '#ffffff' : 'var(--sf-foreground-secondary)',
            fontWeight: 600,
            fontSize: '14px',
            cursor: 'pointer',
            transition: 'all var(--sf-transition-fast)',
          }}
        >
          <MessageSquare size={16} /> Twilio SMS Settings
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('whatsapp')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 16px',
            borderRadius: 'var(--sf-radius)',
            border: 'none',
            backgroundColor: activeTab === 'whatsapp' ? 'var(--sf-primary)' : 'transparent',
            color: activeTab === 'whatsapp' ? '#ffffff' : 'var(--sf-foreground-secondary)',
            fontWeight: 600,
            fontSize: '14px',
            cursor: 'pointer',
            transition: 'all var(--sf-transition-fast)',
          }}
        >
          <MessageSquare size={16} /> Meta WhatsApp Business
        </button>
      </div>

      {activeTab === 'sms' ? (
        /* Twilio Settings */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Status banner */}
          <div
            style={{
              padding: '16px 20px',
              borderRadius: 'var(--sf-radius-lg)',
              backgroundColor: 'var(--sf-color-success-subtle)',
              border: '1px solid var(--sf-color-success)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <CheckCircle size={20} color="var(--sf-color-success-text)" />
              <div>
                <strong style={{ color: 'var(--sf-color-success-text)', fontSize: '14px' }}>
                  Twilio Account Connected & Verified
                </strong>
                <div style={{ fontSize: '12px', color: 'var(--sf-color-success-text)' }}>
                  UK Registered Alpha Sender "ServeFirst CX" approved for 100% carrier delivery.
                </div>
              </div>
            </div>
            <Badge variant="success">Active</Badge>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
            {/* Credentials Card */}
            <Card style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
                API Credentials
              </h3>
              <Input
                label="Twilio Account SID"
                value={accountSid}
                onChange={(e) => setAccountSid(e.target.value)}
              />
              <Input
                label="Auth Token"
                type="password"
                value={authToken}
                onChange={(e) => setAuthToken(e.target.value)}
              />
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <Button variant="secondary" size="sm">
                  Update Credentials
                </Button>
              </div>
            </Card>

            {/* Test Sender */}
            <Card style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
                Send Live Test Message
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--sf-foreground-secondary)' }}>
                Verify delivery before launching campaigns. Deliveries are processed live.
              </p>
              <Input
                label="Destination Mobile Number (E.164)"
                value={testNumber}
                onChange={(e) => setTestNumber(e.target.value)}
                placeholder="+44 7700 900123"
              />
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
                {testStatus === 'delivered' ? (
                  <span style={{ fontSize: '12px', color: 'var(--sf-color-success-text)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <CheckCircle size={14} /> Delivered Today at 14:32
                  </span>
                ) : (
                  <span />
                )}
                <Button
                  variant="primary"
                  size="sm"
                  icon={<Send size={14} />}
                  loading={testStatus === 'sending'}
                  onClick={handleSendTestSMS}
                >
                  Send Test SMS
                </Button>
              </div>
            </Card>
          </div>
        </div>
      ) : (
        /* WhatsApp Settings */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              padding: '16px 20px',
              borderRadius: 'var(--sf-radius-lg)',
              backgroundColor: 'var(--sf-primary-subtle)',
              border: '1px solid var(--sf-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <ShieldCheck size={20} color="var(--sf-primary)" />
              <div>
                <strong style={{ color: 'var(--sf-brand-700)', fontSize: '14px' }}>
                  Meta WhatsApp Business Account Connected
                </strong>
                <div style={{ fontSize: '12px', color: 'var(--sf-brand-600)' }}>
                  Business Display Name "ServeFirst CX" Verified · 2 Templates Live
                </div>
              </div>
            </div>
            <Badge variant="success">Verified</Badge>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
            <Card style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
                Registered WhatsApp Profile
              </h3>
              <Input
                label="Registered Business Phone"
                value={waPhone}
                onChange={(e) => setWaPhone(e.target.value)}
              />
              <Input
                label="Approved Display Name"
                value={waName}
                onChange={(e) => setWaName(e.target.value)}
              />
            </Card>

            <Card style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
                Active WhatsApp Message Templates
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ padding: '10px 12px', backgroundColor: 'var(--sf-background-secondary)', borderRadius: 'var(--sf-radius)', border: '1px solid var(--sf-border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong style={{ fontSize: '13px', color: 'var(--sf-foreground)' }}>csat_post_visit</strong>
                    <Badge variant="success">Approved</Badge>
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--sf-foreground-secondary)', marginTop: '4px' }}>
                    "Hi Priya, thanks for visiting us today! How did we do?"
                  </div>
                </div>

                <div style={{ padding: '10px 12px', backgroundColor: 'var(--sf-background-secondary)', borderRadius: 'var(--sf-radius)', border: '1px solid var(--sf-border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong style={{ fontSize: '13px', color: 'var(--sf-foreground)' }}>csat_reminder</strong>
                    <Badge variant="warning">In Review</Badge>
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--sf-foreground-secondary)', marginTop: '4px' }}>
                    "Quick reminder: We would love your feedback on your recent purchase."
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
};
