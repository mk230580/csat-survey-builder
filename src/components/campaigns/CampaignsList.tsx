import React, { useState } from 'react';
import {
  Plus,
  Search,
  Filter,
  MoreVertical,
  Play,
  Pause,
  Copy,
  Trash2,
  ExternalLink,
  CheckCircle,
  AlertTriangle,
  Clock,
  TrendingUp,
} from 'lucide-react';
import { Campaign } from '../../types';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { Input } from '../common/Input';
import { Card } from '../common/Card';

export interface CampaignsListProps {
  campaigns: Campaign[];
  onNewCampaign: () => void;
  onEditCampaign: (campaign: Campaign) => void;
  onViewAnalytics: () => void;
}

export const CampaignsList: React.FC<CampaignsListProps> = ({
  campaigns,
  onNewCampaign,
  onEditCampaign,
  onViewAnalytics,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);

  const filtered = campaigns.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.channel.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || c.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Top Banner KPI summary */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '16px',
        }}
      >
        <Card padding="16px 20px">
          <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--sf-foreground-secondary)' }}>
            Active Live Campaigns
          </span>
          <div style={{ fontSize: '24px', fontWeight: 800, color: 'var(--sf-foreground)', marginTop: '4px' }}>
            {campaigns.filter((c) => c.status === 'Live').length}
          </div>
          <span style={{ fontSize: '11px', color: 'var(--sf-color-success-text)', fontWeight: 600 }}>
            Collecting feedback in real-time
          </span>
        </Card>

        <Card padding="16px 20px">
          <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--sf-foreground-secondary)' }}>
            Total Responses (Month)
          </span>
          <div style={{ fontSize: '24px', fontWeight: 800, color: 'var(--sf-foreground)', marginTop: '4px' }}>
            11,606
          </div>
          <span style={{ fontSize: '11px', color: 'var(--sf-foreground-muted)' }}>
            Across 5 delivery channels
          </span>
        </Card>

        <Card padding="16px 20px">
          <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--sf-foreground-secondary)' }}>
            Avg. CSAT Satisfaction
          </span>
          <div style={{ fontSize: '24px', fontWeight: 800, color: 'var(--sf-primary)', marginTop: '4px' }}>
            4.7 / 5.0
          </div>
          <span style={{ fontSize: '11px', color: 'var(--sf-color-success-text)', fontWeight: 600 }}>
            +0.3 vs previous quarter
          </span>
        </Card>

        <Card padding="16px 20px">
          <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--sf-foreground-secondary)' }}>
            Needs Attention
          </span>
          <div style={{ fontSize: '24px', fontWeight: 800, color: '#eab308', marginTop: '4px' }}>
            1
          </div>
          <span style={{ fontSize: '11px', color: 'var(--sf-foreground-muted)' }}>
            Checkout survey below target
          </span>
        </Card>
      </div>

      {/* Toolbar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: '280px' }}>
          <div style={{ width: '320px' }}>
            <Input
              placeholder="Search campaigns..."
              icon={<Search size={16} />}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', gap: '6px' }}>
            {['all', 'live', 'scheduled', 'needs attention', 'draft'].map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                style={{
                  padding: '6px 12px',
                  borderRadius: 'var(--sf-radius-full)',
                  border: '1px solid var(--sf-border)',
                  backgroundColor:
                    statusFilter === status ? 'var(--sf-primary)' : 'var(--sf-card-bg)',
                  color: statusFilter === status ? '#ffffff' : 'var(--sf-foreground-secondary)',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  textTransform: 'capitalize',
                  transition: 'all var(--sf-transition-fast)',
                }}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <Button variant="secondary" icon={<TrendingUp size={16} />} onClick={onViewAnalytics}>
            View Analytics
          </Button>
          <Button variant="primary" icon={<Plus size={16} />} onClick={onNewCampaign}>
            Create Campaign
          </Button>
        </div>
      </div>

      {/* Campaigns Table */}
      <div
        style={{
          backgroundColor: 'var(--sf-card-bg)',
          border: '1px solid var(--sf-card-border)',
          borderRadius: 'var(--sf-radius-lg)',
          boxShadow: 'var(--sf-shadow-xs)',
          overflow: 'hidden',
        }}
      >
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: 'var(--sf-background-secondary)', borderBottom: '1px solid var(--sf-border)' }}>
              <th style={{ padding: '14px 20px', fontWeight: 600, color: 'var(--sf-foreground-secondary)' }}>
                Campaign Name
              </th>
              <th style={{ padding: '14px 20px', fontWeight: 600, color: 'var(--sf-foreground-secondary)' }}>
                Channel
              </th>
              <th style={{ padding: '14px 20px', fontWeight: 600, color: 'var(--sf-foreground-secondary)' }}>
                Status
              </th>
              <th style={{ padding: '14px 20px', fontWeight: 600, color: 'var(--sf-foreground-secondary)' }}>
                Responses / Target
              </th>
              <th style={{ padding: '14px 20px', fontWeight: 600, color: 'var(--sf-foreground-secondary)' }}>
                Performance Note
              </th>
              <th style={{ padding: '14px 20px', fontWeight: 600, color: 'var(--sf-foreground-secondary)' }}>
                Last Updated
              </th>
              <th style={{ padding: '14px 20px', width: '50px' }} />
            </tr>
          </thead>
          <tbody>
            {filtered.length > 0 ? (
              filtered.map((c) => (
                <tr
                  key={c.id}
                  style={{
                    borderBottom: '1px solid var(--sf-border)',
                    transition: 'background-color var(--sf-transition-fast)',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--sf-background-secondary)')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                >
                  <td style={{ padding: '16px 20px' }}>
                    <div style={{ fontWeight: 700, color: 'var(--sf-foreground)' }}>{c.name}</div>
                    <div style={{ fontSize: '12px', color: 'var(--sf-foreground-muted)', marginTop: '2px' }}>
                      ID: {c.id}
                    </div>
                  </td>
                  <td style={{ padding: '16px 20px', color: 'var(--sf-foreground-secondary)', fontWeight: 500 }}>
                    {c.channel}
                  </td>
                  <td style={{ padding: '16px 20px' }}>
                    <Badge variant={c.tone}>
                      {c.status}
                    </Badge>
                  </td>
                  <td style={{ padding: '16px 20px', fontWeight: 600, color: 'var(--sf-foreground)' }}>
                    {c.responses}
                  </td>
                  <td style={{ padding: '16px 20px', color: 'var(--sf-foreground-secondary)', fontSize: '13px' }}>
                    {c.rateNote}
                  </td>
                  <td style={{ padding: '16px 20px', color: 'var(--sf-foreground-muted)', fontSize: '13px' }}>
                    {c.updated}
                  </td>
                  <td style={{ padding: '16px 20px', position: 'relative' }}>
                    <button
                      type="button"
                      onClick={() => setActiveMenuId(activeMenuId === c.id ? null : c.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--sf-foreground-muted)',
                        cursor: 'pointer',
                        padding: '4px',
                        borderRadius: 'var(--sf-radius)',
                      }}
                    >
                      <MoreVertical size={18} />
                    </button>

                    {activeMenuId === c.id && (
                      <div
                        className="animate-slide-down"
                        style={{
                          position: 'absolute',
                          right: '20px',
                          top: '40px',
                          backgroundColor: 'var(--sf-card-bg)',
                          border: '1px solid var(--sf-border-strong)',
                          borderRadius: 'var(--sf-radius)',
                          boxShadow: 'var(--sf-shadow-lg)',
                          padding: '6px',
                          zIndex: 50,
                          minWidth: '160px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '2px',
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setActiveMenuId(null);
                            onEditCampaign(c);
                          }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '8px 12px',
                            borderRadius: 'var(--sf-radius-xs)',
                            border: 'none',
                            background: 'transparent',
                            color: 'var(--sf-foreground)',
                            fontSize: '13px',
                            cursor: 'pointer',
                            textAlign: 'left',
                          }}
                        >
                          <ExternalLink size={14} /> Edit Campaign
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveMenuId(null);
                            onViewAnalytics();
                          }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '8px 12px',
                            borderRadius: 'var(--sf-radius-xs)',
                            border: 'none',
                            background: 'transparent',
                            color: 'var(--sf-foreground)',
                            fontSize: '13px',
                            cursor: 'pointer',
                            textAlign: 'left',
                          }}
                        >
                          <TrendingUp size={14} /> Analytics
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} style={{ padding: '48px', textAlign: 'center', color: 'var(--sf-foreground-muted)' }}>
                  No campaigns match your search filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
