import React, { useState } from 'react';
import { Database, CheckCircle2 } from 'lucide-react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { Input } from '../common/Input';
import { Select } from '../common/Select';

export interface RequestSourceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitRequest: (req: any) => void;
}

export const RequestSourceModal: React.FC<RequestSourceModalProps> = ({
  isOpen,
  onClose,
  onSubmitRequest,
}) => {
  const [sourceName, setSourceName] = useState('');
  const [systemType, setSystemType] = useState('PostgreSQL');
  const [syncFreq, setSyncFreq] = useState('Hourly');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sourceName.trim()) return;
    setSubmitted(true);
    setTimeout(() => {
      onSubmitRequest({
        name: sourceName,
        type: systemType,
        schedule: syncFreq,
        notes,
      });
      setSubmitted(false);
      onClose();
    }, 800);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Request New Data Source Integration"
      subtitle="Submit an IT integration request to connect a database, CRM, or POS feed."
    >
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <Input
          label="Data Source / Feed Friendly Name"
          placeholder="e.g. Edinburgh Branch EPOS"
          value={sourceName}
          onChange={(e) => setSourceName(e.target.value)}
          required
        />

        <Select
          label="Source System Type"
          options={[
            { value: 'PostgreSQL', label: 'PostgreSQL Database' },
            { value: 'MySQL', label: 'MySQL / Aurora Database' },
            { value: 'Salesforce', label: 'Salesforce CRM API' },
            { value: 'Shopify', label: 'Shopify Store Webhooks' },
            { value: 'HubSpot', label: 'HubSpot Marketing API' },
            { value: 'Custom REST API', label: 'Custom Enterprise REST API' },
          ]}
          value={systemType}
          onChange={(e) => setSystemType(e.target.value)}
        />

        <Select
          label="Desired Sync Frequency"
          options={[
            { value: 'Real-time', label: 'Real-time Webhook Stream' },
            { value: 'Hourly', label: 'Hourly Batch Sync' },
            { value: 'Daily', label: 'Daily Nightly Sync (02:00)' },
          ]}
          value={syncFreq}
          onChange={(e) => setSyncFreq(e.target.value)}
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '13px', fontWeight: 600, color: 'var(--sf-foreground)' }}>
            Notes & Required Customer Fields
          </label>
          <textarea
            style={{
              padding: '10px 12px',
              fontSize: '13px',
              backgroundColor: 'var(--sf-input-bg)',
              color: 'var(--sf-foreground)',
              border: '1px solid var(--sf-input-border)',
              borderRadius: 'var(--sf-radius)',
              minHeight: '80px',
              outline: 'none',
              resize: 'vertical',
            }}
            placeholder="Specify database host, table names, or custom identifier mappings..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '12px' }}>
          <Button variant="ghost" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" type="submit" loading={submitted}>
            Submit Integration Request
          </Button>
        </div>
      </form>
    </Modal>
  );
};
