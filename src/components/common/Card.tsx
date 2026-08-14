import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  selected?: boolean;
  hoverable?: boolean;
  padding?: number | string;
}

export const Card: React.FC<CardProps> = ({
  children,
  selected = false,
  hoverable = false,
  padding = 24,
  style,
  className = '',
  ...props
}) => {
  return (
    <div
      className={`sf-card ${className}`}
      style={{
        backgroundColor: 'var(--sf-card-bg)',
        border: selected ? '2px solid var(--sf-primary)' : '1px solid var(--sf-card-border)',
        borderRadius: 'var(--sf-radius-lg)',
        boxShadow: selected ? 'var(--sf-shadow-sm)' : 'var(--sf-shadow-xs)',
        padding,
        transition: 'all var(--sf-transition-fast)',
        cursor: hoverable ? 'pointer' : 'default',
        position: 'relative',
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
};
