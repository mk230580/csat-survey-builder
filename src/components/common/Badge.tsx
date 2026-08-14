import React from 'react';
import { StatusTone } from '../../types';

export interface BadgeProps {
  variant?: StatusTone | 'primary' | 'brand' | 'gray';
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'neutral',
  icon,
  children,
  className = '',
  style,
}) => {
  const getColors = () => {
    switch (variant) {
      case 'success':
        return { bg: 'var(--sf-color-success-muted)', fg: 'var(--sf-color-success-text)' };
      case 'warning':
        return { bg: 'var(--sf-color-warning-muted)', fg: 'var(--sf-color-warning-text)' };
      case 'danger':
        return { bg: 'var(--sf-color-danger-muted)', fg: 'var(--sf-color-danger-text)' };
      case 'primary':
      case 'brand':
        return { bg: 'var(--sf-primary-muted)', fg: 'var(--sf-brand-700)' };
      case 'gray':
      case 'neutral':
      default:
        return { bg: 'var(--sf-background-tertiary)', fg: 'var(--sf-foreground-secondary)' };
    }
  };

  const { bg, fg } = getColors();

  return (
    <span
      className={`sf-badge ${className}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
        fontSize: '12px',
        fontWeight: 600,
        lineHeight: 1.4,
        padding: '2px 8px',
        borderRadius: 'var(--sf-radius-full)',
        backgroundColor: bg,
        color: fg,
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {icon && <span style={{ display: 'inline-flex', fontSize: '11px' }}>{icon}</span>}
      {children}
    </span>
  );
};
