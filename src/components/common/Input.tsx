import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  icon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
  label,
  hint,
  error,
  icon,
  style,
  className = '',
  id,
  ...props
}) => {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%' }}>
      {label && (
        <label
          htmlFor={inputId}
          style={{
            fontSize: '13px',
            fontWeight: 600,
            color: 'var(--sf-foreground)',
            lineHeight: 1.3,
          }}
        >
          {label}
        </label>
      )}

      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        {icon && (
          <span
            style={{
              position: 'absolute',
              left: '12px',
              color: 'var(--sf-foreground-muted)',
              display: 'flex',
              alignItems: 'center',
              pointerEvents: 'none',
            }}
          >
            {icon}
          </span>
        )}
        <input
          id={inputId}
          style={{
            width: '100%',
            height: '40px',
            padding: icon ? '0 12px 0 36px' : '0 12px',
            fontSize: '14px',
            backgroundColor: 'var(--sf-input-bg)',
            color: 'var(--sf-foreground)',
            border: `1px solid ${error ? 'var(--sf-color-danger)' : 'var(--sf-input-border)'}`,
            borderRadius: 'var(--sf-radius)',
            transition: 'border-color var(--sf-transition-fast), box-shadow var(--sf-transition-fast)',
            outline: 'none',
            ...style,
          }}
          className={`sf-input ${className}`}
          {...props}
        />
      </div>

      {error ? (
        <span style={{ fontSize: '12px', color: 'var(--sf-color-danger)', fontWeight: 500 }}>
          {error}
        </span>
      ) : hint ? (
        <span style={{ fontSize: '12px', color: 'var(--sf-foreground-muted)' }}>{hint}</span>
      ) : null}
    </div>
  );
};
