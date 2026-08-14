import React from 'react';

export interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  desc?: string;
  disabled?: boolean;
}

export const Switch: React.FC<SwitchProps> = ({
  checked,
  onChange,
  label,
  desc,
  disabled = false,
}) => {
  return (
    <label
      style={{
        display: 'inline-flex',
        alignItems: 'flex-start',
        gap: '12px',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.6 : 1,
        userSelect: 'none',
      }}
    >
      <div
        role="switch"
        aria-checked={checked}
        tabIndex={disabled ? -1 : 0}
        onClick={() => !disabled && onChange(!checked)}
        onKeyDown={(e) => {
          if (!disabled && (e.key === ' ' || e.key === 'Enter')) {
            e.preventDefault();
            onChange(!checked);
          }
        }}
        style={{
          width: '40px',
          height: '22px',
          backgroundColor: checked ? 'var(--sf-primary)' : 'var(--sf-neutral-300)',
          borderRadius: 'var(--sf-radius-full)',
          position: 'relative',
          transition: 'background-color var(--sf-transition-fast)',
          flexShrink: 0,
          marginTop: '2px',
        }}
      >
        <span
          style={{
            position: 'absolute',
            top: '3px',
            left: checked ? '21px' : '3px',
            width: '16px',
            height: '16px',
            backgroundColor: '#ffffff',
            borderRadius: '50%',
            transition: 'left var(--sf-transition-fast)',
            boxShadow: 'var(--sf-shadow-xs)',
          }}
        />
      </div>

      {(label || desc) && (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {label && (
            <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--sf-foreground)' }}>
              {label}
            </span>
          )}
          {desc && (
            <span style={{ fontSize: '13px', color: 'var(--sf-foreground-secondary)' }}>
              {desc}
            </span>
          )}
        </div>
      )}
    </label>
  );
};
