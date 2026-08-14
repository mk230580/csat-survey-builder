import React from 'react';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  hint?: string;
  error?: string;
  options: SelectOption[];
}

export const Select: React.FC<SelectProps> = ({
  label,
  hint,
  error,
  options,
  style,
  className = '',
  id,
  ...props
}) => {
  const selectId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%' }}>
      {label && (
        <label
          htmlFor={selectId}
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

      <select
        id={selectId}
        style={{
          width: '100%',
          height: '40px',
          padding: '0 32px 0 12px',
          fontSize: '14px',
          backgroundColor: 'var(--sf-input-bg)',
          color: 'var(--sf-foreground)',
          border: `1px solid ${error ? 'var(--sf-color-danger)' : 'var(--sf-input-border)'}`,
          borderRadius: 'var(--sf-radius)',
          outline: 'none',
          appearance: 'none',
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23737373' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'right 10px center',
          backgroundSize: '16px',
          cursor: 'pointer',
          ...style,
        }}
        className={`sf-select ${className}`}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} disabled={opt.disabled}>
            {opt.label}
          </option>
        ))}
      </select>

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
