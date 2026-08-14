import React, { useState } from 'react';
import {
  Globe,
  Copy,
  Check,
  Code2,
  CheckCircle,
  Play,
  Monitor,
  AlertTriangle,
} from 'lucide-react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Input } from '../common/Input';
import { Switch } from '../common/Switch';
import { Badge } from '../common/Badge';

export const WidgetSetupView: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [testMode, setTestMode] = useState(true);
  const [whitelistDomain, setWhitelistDomain] = useState('servefirst-client.co.uk');
  const [testing, setTesting] = useState(false);
  const [tested, setTested] = useState(true);

  const snippet = `<script src="https://cdn.servefirst.co.uk/widget.js"
        data-workspace="sf-client-uk"
        data-test-mode="${testMode ? 'true' : 'false'}"
        defer></script>`;

  const handleCopy = () => {
    navigator.clipboard.writeText(snippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRunTest = () => {
    setTesting(true);
    setTimeout(() => {
      setTesting(false);
      setTested(true);
    }, 1200);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h2 style={{ fontSize: '22px', fontWeight: 800, color: 'var(--sf-foreground)' }}>
          Website & Web-App On-Site Widget Setup
        </h2>
        <p style={{ fontSize: '13px', color: 'var(--sf-foreground-secondary)', marginTop: '2px' }}>
          Embed the ServeFirst lightweight client SDK to trigger on-site CSAT and NPS surveys seamlessly.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
        {/* Snippet Card */}
        <Card style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Code2 size={18} color="var(--sf-primary)" />
              <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
                Installation Code Snippet
              </h3>
            </div>
            <Button
              variant="secondary"
              size="sm"
              icon={copied ? <Check size={14} color="#16a34a" /> : <Copy size={14} />}
              onClick={handleCopy}
            >
              {copied ? 'Copied to Clipboard!' : 'Copy Snippet'}
            </Button>
          </div>

          <p style={{ fontSize: '13px', color: 'var(--sf-foreground-secondary)' }}>
            Paste this snippet into your website's <code style={{ fontFamily: 'var(--sf-font-mono)', backgroundColor: 'var(--sf-background-tertiary)', padding: '2px 4px', borderRadius: '4px' }}>&lt;head&gt;</code> or Google Tag Manager.
          </p>

          <pre
            style={{
              padding: '14px 16px',
              backgroundColor: 'var(--sf-neutral-900)',
              color: '#f4f1f8',
              borderRadius: 'var(--sf-radius)',
              fontFamily: 'var(--sf-font-mono)',
              fontSize: '12px',
              lineHeight: 1.5,
              overflowX: 'auto',
              border: '1px solid var(--sf-border-strong)',
            }}
          >
            {snippet}
          </pre>
        </Card>

        {/* Configuration & Testing */}
        <Card style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
            Widget Domain & Sandbox Mode
          </h3>

          <Input
            label="Whitelisted Website Domain"
            value={whitelistDomain}
            onChange={(e) => setWhitelistDomain(e.target.value)}
            hint="Surveys will only execute on authorized hostname origins."
          />

          <div
            style={{
              padding: '12px 16px',
              backgroundColor: 'var(--sf-background-secondary)',
              borderRadius: 'var(--sf-radius)',
              border: '1px solid var(--sf-border)',
            }}
          >
            <Switch
              checked={testMode}
              onChange={setTestMode}
              label="Developer Sandbox / Test Mode"
              desc="Only renders surveys for logged-in workspace administrators."
            />
          </div>

          <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--sf-border)', paddingTop: '12px' }}>
            {tested ? (
              <span style={{ fontSize: '12px', color: 'var(--sf-color-success-text)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                <CheckCircle size={14} /> Widget Verified on {whitelistDomain}
              </span>
            ) : (
              <span style={{ fontSize: '12px', color: 'var(--sf-foreground-muted)' }}>Not tested yet</span>
            )}

            <Button variant="primary" size="sm" icon={<Play size={13} />} loading={testing} onClick={handleRunTest}>
              Test Live Injection
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};
