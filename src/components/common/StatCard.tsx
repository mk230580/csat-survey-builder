import React from 'react';
import { TrendingUp, Star, Smile, MessageCircle, BarChart3 } from 'lucide-react';
import { KPI } from '../../types';

export const StatCard: React.FC<KPI> = ({
  label,
  value,
  unit,
  delta,
  deltaLabel,
  icon,
}) => {
  const renderIcon = () => {
    switch (icon) {
      case 'star':
        return <Star size={20} className="text-amber-500" color="#eab308" />;
      case 'trending-up':
        return <TrendingUp size={20} color="#16a34a" />;
      case 'smile':
        return <Smile size={20} color="#9341df" />;
      case 'message-circle':
        return <MessageCircle size={20} color="var(--sf-primary)" />;
      default:
        return <BarChart3 size={20} color="var(--sf-primary)" />;
    }
  };

  return (
    <div
      style={{
        backgroundColor: 'var(--sf-card-bg)',
        border: '1px solid var(--sf-card-border)',
        borderRadius: 'var(--sf-radius-lg)',
        padding: '20px 24px',
        boxShadow: 'var(--sf-shadow-xs)',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        flex: 1,
        minWidth: '220px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--sf-foreground-secondary)' }}>
          {label}
        </span>
        <div
          style={{
            width: '36px',
            height: '36px',
            borderRadius: 'var(--sf-radius)',
            backgroundColor: 'var(--sf-background-tertiary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {renderIcon()}
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
        <span
          style={{
            fontSize: '30px',
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            color: 'var(--sf-foreground)',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {value}
        </span>
        {unit && (
          <span style={{ fontSize: '14px', color: 'var(--sf-foreground-muted)', fontWeight: 500 }}>
            {unit}
          </span>
        )}
      </div>

      {delta && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px' }}>
          <span
            style={{
              color: delta.startsWith('+') ? 'var(--sf-color-success-text)' : 'var(--sf-color-danger-text)',
              fontWeight: 700,
            }}
          >
            {delta}
          </span>
          {deltaLabel && (
            <span style={{ color: 'var(--sf-foreground-muted)' }}>{deltaLabel}</span>
          )}
        </div>
      )}
    </div>
  );
};
