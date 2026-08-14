import React, { useState } from 'react';
import {
  Database,
  Plus,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Clock,
  Layers,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import { DataSource } from '../../types';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { Card } from '../common/Card';
import { Modal } from '../common/Modal';
import { RequestSourceModal } from './RequestSourceModal';

export interface DataSourcesViewProps {
  dataSources: DataSource[];
  onAddDataSource: (ds: DataSource) => void;
}

export const DataSourcesView: React.FC<DataSourcesViewProps> = ({
  dataSources,
  onAddDataSource,
}) => {
  const [selectedDs, setSelectedDs] = useState<DataSource | null>(null);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [syncingId, setSyncingId] = useState<string | null>(null);

  const handleSyncNow = (id: string) => {
    setSyncingId(id);
    setTimeout(() => {
      setSyncingId(null);
    }, 1200);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ fontSize: '22px', fontWeight: 800, color: 'var(--sf-foreground)' }}>
            Customer Data Sources & POS Feeds
          </h2>
          <p style={{ fontSize: '13px', color: 'var(--sf-foreground-secondary)', marginTop: '2px' }}>
            Manage database connectors, CRM integrations, and schema field mappings for audience targeting.
          </p>
        </div>

        <Button variant="primary" icon={<Plus size={16} />} onClick={() => setShowRequestModal(true)}>
          Request New Source
        </Button>
      </div>

      {/* Grid of Sources */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
        {dataSources.map((ds) => (
          <Card key={ds.id} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: 'var(--sf-radius)',
                    backgroundColor: 'var(--sf-primary-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Database size={20} color="var(--sf-primary)" />
                </div>
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
                    {ds.name}
                  </h3>
                  <span style={{ fontSize: '12px', color: 'var(--sf-foreground-muted)' }}>
                    {ds.type}
                  </span>
                </div>
              </div>

              <Badge variant="success">
                {ds.status}
              </Badge>
            </div>

            <div
              style={{
                backgroundColor: 'var(--sf-background-secondary)',
                padding: '12px 14px',
                borderRadius: 'var(--sf-radius)',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
                fontSize: '12px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--sf-foreground-muted)' }}>Endpoint / Host:</span>
                <span style={{ fontFamily: 'var(--sf-font-mono)', color: 'var(--sf-foreground)' }}>{ds.endpoint}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--sf-foreground-muted)' }}>Sync Schedule:</span>
                <span style={{ color: 'var(--sf-foreground)' }}>{ds.schedule}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--sf-foreground-muted)' }}>Active Ingested Rows:</span>
                <strong style={{ color: 'var(--sf-foreground)' }}>{ds.rows.toLocaleString()} records</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--sf-foreground-muted)' }}>Last Successful Sync:</span>
                <span style={{ color: 'var(--sf-foreground-secondary)' }}>{ds.lastSync}</span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--sf-border)', paddingTop: '12px' }}>
              <Button
                variant="ghost"
                size="sm"
                icon={<RefreshCw size={13} />}
                loading={syncingId === ds.id}
                onClick={() => handleSyncNow(ds.id)}
              >
                Sync Now
              </Button>

              <Button
                variant="secondary"
                size="sm"
                icon={<Layers size={13} />}
                onClick={() => setSelectedDs(ds)}
              >
                View Field Mapping
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Field Mapping Inspection Modal */}
      {selectedDs && (
        <Modal
          isOpen={!!selectedDs}
          onClose={() => setSelectedDs(null)}
          title={`Field Schema Mapping — ${selectedDs.name}`}
          subtitle="System field bindings mapped from the raw database columns to ServeFirst schema."
          maxWidth={600}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left' }}>
              <thead>
                <tr style={{ backgroundColor: 'var(--sf-background-secondary)', borderBottom: '1px solid var(--sf-border)' }}>
                  <th style={{ padding: '10px 14px', fontWeight: 600, color: 'var(--sf-foreground-secondary)' }}>ServeFirst Standard Property</th>
                  <th style={{ padding: '10px 14px', fontWeight: 600, color: 'var(--sf-foreground-secondary)' }}>Source Column Binding</th>
                  <th style={{ padding: '10px 14px', fontWeight: 600, color: 'var(--sf-foreground-secondary)' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(selectedDs.map).map(([key, col]) => (
                  <tr key={key} style={{ borderBottom: '1px solid var(--sf-border)' }}>
                    <td style={{ padding: '12px 14px', fontWeight: 600, color: 'var(--sf-foreground)' }}>
                      {key}
                    </td>
                    <td style={{ padding: '12px 14px', fontFamily: 'var(--sf-font-mono)', color: 'var(--sf-primary)' }}>
                      {col}
                    </td>
                    <td style={{ padding: '12px 14px' }}>
                      <Badge variant="success">Mapped</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Modal>
      )}

      {/* Request Modal */}
      <RequestSourceModal
        isOpen={showRequestModal}
        onClose={() => setShowRequestModal(false)}
        onSubmitRequest={(req) => {
          onAddDataSource({
            id: `ds-${Date.now()}`,
            name: req.name,
            type: req.type,
            endpoint: 'gateway.prod.servefirst.co.uk',
            schedule: req.schedule,
            lastSync: 'Pending initial sync',
            owner: 'IT Integrations',
            status: 'Connected',
            rows: 0,
            map: {
              customerId: 'id',
              email: 'email',
              phone: 'phone',
              name: 'name',
              consent: 'consent_flag',
            },
          });
        }}
      />
    </div>
  );
};
