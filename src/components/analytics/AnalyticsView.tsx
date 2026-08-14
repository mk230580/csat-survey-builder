import React, { useState } from 'react';
import {
  BarChart3,
  TrendingUp,
  Star,
  Smile,
  Download,
  Calendar,
  Filter,
  CheckCircle2,
} from 'lucide-react';
import { KPI } from '../../types';
import { StatCard } from '../common/StatCard';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';

export interface AnalyticsViewProps {
  kpis: KPI[];
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ kpis }) => {
  const [timeRange, setTimeRange] = useState('Last 30 days');

  const ratingDistribution = [
    { star: 5, pct: 68, count: 10096, color: '#16a34a' },
    { star: 4, pct: 22, count: 3266, color: '#65a30d' },
    { star: 3, pct: 6, count: 890, color: '#eab308' },
    { star: 2, pct: 2, count: 298, color: '#ea580c' },
    { star: 1, pct: 2, count: 298, color: '#dc2626' },
  ];

  const channelPerformance = [
    { channel: 'In-App Mobile', responses: 3120, rate: '51.8%', csat: '4.85 / 5', tone: 'success' as const },
    { channel: 'WhatsApp Business', responses: 5892, rate: '42.1%', csat: '4.78 / 5', tone: 'success' as const },
    { channel: 'SMS Text Message', responses: 2410, rate: '31.4%', csat: '4.64 / 5', tone: 'success' as const },
    { channel: 'Email Feedback', responses: 3242, rate: '24.2%', csat: '4.50 / 5', tone: 'neutral' as const },
    { channel: 'Website On-Site Widget', responses: 184, rate: '6.2%', csat: '4.10 / 5', tone: 'warning' as const },
  ];

  const touchpointDrivers = [
    { touchpoint: 'Staff Friendliness & Helpfulness', score: '4.92 / 5', delta: '+0.4', positive: true },
    { touchpoint: 'Facility & Store Cleanliness', score: '4.81 / 5', delta: '+0.2', positive: true },
    { touchpoint: 'Product Availability & Presentation', score: '4.65 / 5', delta: '+0.1', positive: true },
    { touchpoint: 'Queue & Checkout Speed', score: '4.38 / 5', delta: '-0.3', positive: false },
    { touchpoint: 'Value for Money', score: '4.12 / 5', delta: '+0.1', positive: true },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      {/* Top Controls */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ fontSize: '22px', fontWeight: 800, color: 'var(--sf-foreground)' }}>
            CX Performance & CSAT Analytics
          </h2>
          <p style={{ fontSize: '13px', color: 'var(--sf-foreground-secondary)', marginTop: '2px' }}>
            Unified real-time customer satisfaction metrics across all delivery channels and branches.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ display: 'flex', backgroundColor: 'var(--sf-card-bg)', border: '1px solid var(--sf-border)', borderRadius: 'var(--sf-radius)', padding: '2px' }}>
            {['Last 7 days', 'Last 30 days', 'Quarter to date', 'Year to date'].map((range) => (
              <button
                key={range}
                type="button"
                onClick={() => setTimeRange(range)}
                style={{
                  padding: '6px 12px',
                  borderRadius: 'var(--sf-radius-xs)',
                  border: 'none',
                  backgroundColor: timeRange === range ? 'var(--sf-primary)' : 'transparent',
                  color: timeRange === range ? '#ffffff' : 'var(--sf-foreground-secondary)',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all var(--sf-transition-fast)',
                }}
              >
                {range}
              </button>
            ))}
          </div>

          <Button variant="secondary" icon={<Download size={14} />}>
            Export PDF Report
          </Button>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
        {kpis.map((kpi, idx) => (
          <StatCard key={idx} {...kpi} />
        ))}
      </div>

      {/* Breakdown Row: Star Distribution & Driver Touchpoints */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '20px' }}>
        {/* Star Rating Breakdown */}
        <Card style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '16px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
              CSAT Rating Distribution
            </span>
            <Badge variant="success">90% Positive (4–5 ★)</Badge>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {ratingDistribution.map((item) => (
              <div key={item.star} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '13px' }}>
                <span style={{ width: '45px', fontWeight: 600, color: 'var(--sf-foreground)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  {item.star} <Star size={12} fill="#f59e0b" color="#f59e0b" />
                </span>

                {/* Progress bar */}
                <div style={{ flex: 1, height: '8px', backgroundColor: 'var(--sf-background-tertiary)', borderRadius: 'var(--sf-radius-full)', overflow: 'hidden' }}>
                  <div
                    style={{
                      height: '100%',
                      width: `${item.pct}%`,
                      backgroundColor: item.color,
                      borderRadius: 'var(--sf-radius-full)',
                      transition: 'width 0.6s ease-out',
                    }}
                  />
                </div>

                <span style={{ width: '38px', textAlign: 'right', fontWeight: 700, color: 'var(--sf-foreground)' }}>
                  {item.pct}%
                </span>
                <span style={{ width: '70px', textAlign: 'right', color: 'var(--sf-foreground-muted)', fontSize: '12px' }}>
                  ({item.count.toLocaleString()})
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Touchpoint Drivers */}
        <Card style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '16px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
              Key Satisfaction Drivers
            </span>
            <span style={{ fontSize: '12px', color: 'var(--sf-foreground-muted)' }}>
              Ranked by customer impact
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {touchpointDrivers.map((driver, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 14px',
                  backgroundColor: 'var(--sf-background-secondary)',
                  borderRadius: 'var(--sf-radius)',
                  border: '1px solid var(--sf-border)',
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--sf-foreground)' }}>
                    {driver.touchpoint}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '14px', fontWeight: 800, color: 'var(--sf-primary)' }}>
                    {driver.score}
                  </span>
                  <span
                    style={{
                      fontSize: '12px',
                      fontWeight: 700,
                      color: driver.positive ? 'var(--sf-color-success-text)' : 'var(--sf-color-danger-text)',
                    }}
                  >
                    {driver.delta}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Channel Performance Table */}
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '18px 24px', borderBottom: '1px solid var(--sf-border)' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
            Channel Engagement & Conversion Comparison
          </h3>
          <p style={{ fontSize: '13px', color: 'var(--sf-foreground-secondary)', marginTop: '2px' }}>
            Comparing response volumes and CSAT scores across active delivery channels.
          </p>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: 'var(--sf-background-secondary)', borderBottom: '1px solid var(--sf-border)' }}>
              <th style={{ padding: '12px 24px', fontWeight: 600, color: 'var(--sf-foreground-secondary)' }}>Channel</th>
              <th style={{ padding: '12px 24px', fontWeight: 600, color: 'var(--sf-foreground-secondary)' }}>Total Responses</th>
              <th style={{ padding: '12px 24px', fontWeight: 600, color: 'var(--sf-foreground-secondary)' }}>Response Rate</th>
              <th style={{ padding: '12px 24px', fontWeight: 600, color: 'var(--sf-foreground-secondary)' }}>Avg CSAT Score</th>
              <th style={{ padding: '12px 24px', fontWeight: 600, color: 'var(--sf-foreground-secondary)' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {channelPerformance.map((ch, idx) => (
              <tr key={idx} style={{ borderBottom: '1px solid var(--sf-border)' }}>
                <td style={{ padding: '14px 24px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
                  {ch.channel}
                </td>
                <td style={{ padding: '14px 24px', color: 'var(--sf-foreground)' }}>
                  {ch.responses.toLocaleString()}
                </td>
                <td style={{ padding: '14px 24px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
                  {ch.rate}
                </td>
                <td style={{ padding: '14px 24px', fontWeight: 700, color: 'var(--sf-primary)' }}>
                  {ch.csat}
                </td>
                <td style={{ padding: '14px 24px' }}>
                  <Badge variant={ch.tone}>
                    {ch.tone === 'success' ? 'High Conversion' : ch.tone === 'warning' ? 'Optimization Needed' : 'Normal'}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};
