import React from 'react';
import {
  Database,
  Plus,
  Trash2,
  Users,
  ShieldCheck,
  AlertCircle,
  EyeOff,
  CheckCircle,
} from 'lucide-react';
import { DataSource, FilterGroup, FilterRow } from '../../types';
import { Button } from '../common/Button';
import { Select } from '../common/Select';
import { Input } from '../common/Input';
import { Badge } from '../common/Badge';
import { SAMPLE_CUSTOMERS } from '../../data/initialData';

export interface Step2SegmentProps {
  dataSources: DataSource[];
  selectedSource: string;
  onSelectSource: (sourceId: string) => void;
  groups: FilterGroup[];
  onUpdateGroups: (groups: FilterGroup[]) => void;
}

export const Step2Segment: React.FC<Step2SegmentProps> = ({
  dataSources,
  selectedSource,
  onSelectSource,
  groups,
  onUpdateGroups,
}) => {
  const currentSource = dataSources.find((d) => d.id === selectedSource) || dataSources[0];

  const fieldOptions = [
    { value: 'store location', label: 'Store Location' },
    { value: 'last purchased product', label: 'Last Purchased Product' },
    { value: 'days since last purchase', label: 'Days Since Last Purchase' },
    { value: 'total spend', label: 'Total Customer Lifetime Spend (£)' },
    { value: 'transaction count', label: 'Number of Transactions' },
    { value: 'customer tier', label: 'Loyalty Tier (Gold/Silver/Bronze)' },
  ];

  const operatorOptions = [
    { value: 'is', label: 'is exactly' },
    { value: 'equals', label: 'equals' },
    { value: 'greater than', label: 'is greater than (>)' },
    { value: 'less than', label: 'is less than (<)' },
    { value: 'contains', label: 'contains keyword' },
  ];

  const handleAddRow = (groupIndex: number) => {
    const newGroups = [...groups];
    newGroups[groupIndex].rows.push({
      field: 'days since last purchase',
      op: 'greater than',
      value: '7',
    });
    onUpdateGroups(newGroups);
  };

  const handleRemoveRow = (groupIndex: number, rowIndex: number) => {
    const newGroups = [...groups];
    newGroups[groupIndex].rows = newGroups[groupIndex].rows.filter((_, i) => i !== rowIndex);
    if (newGroups[groupIndex].rows.length === 0) {
      newGroups[groupIndex].rows.push({
        field: 'store location',
        op: 'is',
        value: 'Marble Arch, London',
      });
    }
    onUpdateGroups(newGroups);
  };

  const handleRowChange = (
    groupIndex: number,
    rowIndex: number,
    key: keyof FilterRow,
    value: string
  ) => {
    const newGroups = [...groups];
    newGroups[groupIndex].rows[rowIndex][key] = value;
    onUpdateGroups(newGroups);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {/* 1. Connected Data Source */}
      <div>
        <div style={{ marginBottom: '16px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
            1. Select Customer Data Source
          </h3>
          <p style={{ fontSize: '13px', color: 'var(--sf-foreground-secondary)', marginTop: '4px' }}>
            Choose the connected database, CRM, or POS feed that identifies the audience for this campaign.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '16px',
          }}
        >
          {dataSources.map((ds) => {
            const isSelected = selectedSource === ds.id;
            return (
              <div
                key={ds.id}
                onClick={() => onSelectSource(ds.id)}
                style={{
                  padding: '16px 20px',
                  borderRadius: 'var(--sf-radius-lg)',
                  border: `2px solid ${isSelected ? 'var(--sf-primary)' : 'var(--sf-card-border)'}`,
                  backgroundColor: isSelected ? 'var(--sf-primary-subtle)' : 'var(--sf-card-bg)',
                  boxShadow: isSelected ? 'var(--sf-shadow-sm)' : 'var(--sf-shadow-xs)',
                  cursor: 'pointer',
                  transition: 'all var(--sf-transition-fast)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Database size={16} color="var(--sf-primary)" />
                    <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
                      {ds.name}
                    </span>
                  </div>
                  <Badge variant="success">Connected</Badge>
                </div>

                <div style={{ fontSize: '12px', color: 'var(--sf-foreground-secondary)' }}>
                  {ds.type} · {ds.rows.toLocaleString()} active records
                </div>
                <div style={{ fontSize: '11px', color: 'var(--sf-foreground-muted)' }}>
                  Sync: {ds.schedule}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Multi-rule Filter Builder */}
      <div>
        <div style={{ marginBottom: '16px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
            2. Customer Audience Filters
          </h3>
          <p style={{ fontSize: '13px', color: 'var(--sf-foreground-secondary)', marginTop: '4px' }}>
            Filter specific customers who match transaction conditions, recency, or location.
          </p>
        </div>

        <div
          style={{
            backgroundColor: 'var(--sf-card-bg)',
            border: '1px solid var(--sf-card-border)',
            borderRadius: 'var(--sf-radius-lg)',
            padding: '24px',
            boxShadow: 'var(--sf-shadow-xs)',
          }}
        >
          {groups.map((group, gIdx) => (
            <div key={gIdx} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    color: 'var(--sf-primary)',
                    backgroundColor: 'var(--sf-primary-muted)',
                    padding: '4px 10px',
                    borderRadius: 'var(--sf-radius)',
                  }}
                >
                  Match Rules (AND)
                </span>
                <span style={{ fontSize: '12px', color: 'var(--sf-foreground-muted)' }}>
                  All criteria must be satisfied for a customer to receive the survey.
                </span>
              </div>

              {group.rows.map((row, rIdx) => (
                <div
                  key={rIdx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    flexWrap: 'wrap',
                    padding: '12px',
                    backgroundColor: 'var(--sf-background-secondary)',
                    borderRadius: 'var(--sf-radius)',
                    border: '1px solid var(--sf-border)',
                  }}
                >
                  <div style={{ width: '220px' }}>
                    <Select
                      options={fieldOptions}
                      value={row.field}
                      onChange={(e) => handleRowChange(gIdx, rIdx, 'field', e.target.value)}
                    />
                  </div>
                  <div style={{ width: '180px' }}>
                    <Select
                      options={operatorOptions}
                      value={row.op}
                      onChange={(e) => handleRowChange(gIdx, rIdx, 'op', e.target.value)}
                    />
                  </div>
                  <div style={{ flex: 1, minWidth: '180px' }}>
                    <Input
                      value={row.value}
                      placeholder="Enter match criteria..."
                      onChange={(e) => handleRowChange(gIdx, rIdx, 'value', e.target.value)}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveRow(gIdx, rIdx)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: 'var(--sf-foreground-muted)',
                      cursor: 'pointer',
                      padding: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      borderRadius: 'var(--sf-radius)',
                    }}
                    title="Remove rule"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}

              <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                <Button
                  variant="secondary"
                  size="sm"
                  icon={<Plus size={14} />}
                  onClick={() => handleAddRow(gIdx)}
                >
                  Add Condition Rule
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Real-Time Audience Count & Consent Breakdown */}
      <div>
        <div style={{ marginBottom: '16px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
            3. Audience Calculation & Compliance
          </h3>
          <p style={{ fontSize: '13px', color: 'var(--sf-foreground-secondary)', marginTop: '4px' }}>
            ServeFirst automatically checks GDPR / PECR consent and communication channel validity.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px',
            marginBottom: '20px',
          }}
        >
          <div style={{ padding: '16px', backgroundColor: 'var(--sf-card-bg)', border: '1px solid var(--sf-card-border)', borderRadius: 'var(--sf-radius-lg)' }}>
            <div style={{ fontSize: '12px', color: 'var(--sf-foreground-secondary)', fontWeight: 600 }}>
              Matched Transactions
            </div>
            <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--sf-foreground)', marginTop: '4px' }}>
              18,450
            </div>
            <div style={{ fontSize: '11px', color: 'var(--sf-foreground-muted)', marginTop: '2px' }}>
              Raw rows from {currentSource.name}
            </div>
          </div>

          <div style={{ padding: '16px', backgroundColor: 'var(--sf-card-bg)', border: '1px solid var(--sf-card-border)', borderRadius: 'var(--sf-radius-lg)' }}>
            <div style={{ fontSize: '12px', color: 'var(--sf-foreground-secondary)', fontWeight: 600 }}>
              Unique Customers
            </div>
            <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--sf-foreground)', marginTop: '4px' }}>
              12,300
            </div>
            <div style={{ fontSize: '11px', color: 'var(--sf-foreground-muted)', marginTop: '2px' }}>
              De-duplicated by Customer ID
            </div>
          </div>

          <div style={{ padding: '16px', backgroundColor: 'var(--sf-primary-subtle)', border: '1px solid var(--sf-primary)', borderRadius: 'var(--sf-radius-lg)' }}>
            <div style={{ fontSize: '12px', color: 'var(--sf-brand-700)', fontWeight: 700 }}>
              Contactable Audience
            </div>
            <div style={{ fontSize: '24px', fontWeight: 800, color: 'var(--sf-primary)', marginTop: '4px' }}>
              9,840
            </div>
            <div style={{ fontSize: '11px', color: 'var(--sf-brand-700)', marginTop: '2px' }}>
              Consented + valid mobile/email
            </div>
          </div>

          <div style={{ padding: '16px', backgroundColor: 'var(--sf-card-bg)', border: '1px solid var(--sf-card-border)', borderRadius: 'var(--sf-radius-lg)' }}>
            <div style={{ fontSize: '12px', color: 'var(--sf-foreground-secondary)', fontWeight: 600 }}>
              Excluded (No Consent)
            </div>
            <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--sf-foreground-muted)', marginTop: '4px' }}>
              2,460
            </div>
            <div style={{ fontSize: '11px', color: 'var(--sf-foreground-muted)', marginTop: '2px' }}>
              Protected by privacy guardrails
            </div>
          </div>
        </div>

        {/* Sample Customer Table Preview */}
        <div
          style={{
            backgroundColor: 'var(--sf-card-bg)',
            border: '1px solid var(--sf-card-border)',
            borderRadius: 'var(--sf-radius-lg)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              padding: '16px 20px',
              borderBottom: '1px solid var(--sf-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Users size={16} color="var(--sf-primary)" />
              <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
                Sample Customer Records (Masked)
              </span>
            </div>
            <span style={{ fontSize: '12px', color: 'var(--sf-foreground-muted)' }}>
              Showing first 6 of 9,840 contactable customers
            </span>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left' }}>
              <thead>
                <tr style={{ backgroundColor: 'var(--sf-background-secondary)', borderBottom: '1px solid var(--sf-border)' }}>
                  <th style={{ padding: '12px 16px', fontWeight: 600, color: 'var(--sf-foreground-secondary)' }}>Customer Name</th>
                  <th style={{ padding: '12px 16px', fontWeight: 600, color: 'var(--sf-foreground-secondary)' }}>Email</th>
                  <th style={{ padding: '12px 16px', fontWeight: 600, color: 'var(--sf-foreground-secondary)' }}>Phone</th>
                  <th style={{ padding: '12px 16px', fontWeight: 600, color: 'var(--sf-foreground-secondary)' }}>Location</th>
                  <th style={{ padding: '12px 16px', fontWeight: 600, color: 'var(--sf-foreground-secondary)' }}>Last Visit</th>
                  <th style={{ padding: '12px 16px', fontWeight: 600, color: 'var(--sf-foreground-secondary)' }}>Consent</th>
                </tr>
              </thead>
              <tbody>
                {SAMPLE_CUSTOMERS.map((row) => (
                  <tr key={row.id} style={{ borderBottom: '1px solid var(--sf-border)' }}>
                    <td style={{ padding: '12px 16px', fontWeight: 600, color: 'var(--sf-foreground)' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                        {row.name} <EyeOff size={12} color="var(--sf-foreground-muted)" />
                      </span>
                    </td>
                    <td style={{ padding: '12px 16px', color: 'var(--sf-foreground-secondary)' }}>{row.email}</td>
                    <td style={{ padding: '12px 16px', color: 'var(--sf-foreground-secondary)' }}>{row.phone}</td>
                    <td style={{ padding: '12px 16px', color: 'var(--sf-foreground-secondary)' }}>{row.store}</td>
                    <td style={{ padding: '12px 16px', color: 'var(--sf-foreground-muted)' }}>{row.date}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <Badge variant={row.consent ? 'success' : 'neutral'}>
                        {row.consent ? 'Consented' : 'No Consent'}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
