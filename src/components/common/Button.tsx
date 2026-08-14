import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  loading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  loading = false,
  className = '',
  disabled,
  style,
  ...props
}) => {
  const baseStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    fontFamily: 'var(--sf-font-sans)',
    fontWeight: 600,
    borderRadius: 'var(--sf-radius)',
    border: '1px solid transparent',
    cursor: disabled || loading ? 'not-allowed' : 'pointer',
    opacity: disabled || loading ? 0.6 : 1,
    transition: 'all var(--sf-transition-fast)',
    whiteSpace: 'nowrap',
    userSelect: 'none',
    textDecoration: 'none',
  };

  const sizeStyles: Record<string, React.CSSProperties> = {
    sm: { height: '32px', padding: '0 12px', fontSize: '13px' },
    md: { height: '40px', padding: '0 16px', fontSize: '14px' },
    lg: { height: '48px', padding: '0 24px', fontSize: '15px' },
  };

  const variantStyles: Record<string, React.CSSProperties> = {
    primary: {
      backgroundColor: 'var(--sf-primary)',
      color: 'var(--sf-primary-foreground)',
      borderColor: 'transparent',
    },
    secondary: {
      backgroundColor: 'var(--sf-card-bg)',
      color: 'var(--sf-foreground)',
      borderColor: 'var(--sf-border-strong)',
    },
    outline: {
      backgroundColor: 'transparent',
      color: 'var(--sf-primary)',
      borderColor: 'var(--sf-primary)',
    },
    ghost: {
      backgroundColor: 'transparent',
      color: 'var(--sf-foreground-secondary)',
      borderColor: 'transparent',
    },
    danger: {
      backgroundColor: 'var(--sf-color-danger)',
      color: '#ffffff',
      borderColor: 'transparent',
    },
  };

  return (
    <button
      disabled={disabled || loading}
      style={{
        ...baseStyle,
        ...sizeStyles[size],
        ...variantStyles[variant],
        ...style,
      }}
      className={`sf-button ${className}`}
      {...props}
    >
      {loading ? (
        <span
          style={{
            width: '14px',
            height: '14px',
            border: '2px solid currentColor',
            borderRightColor: 'transparent',
            borderRadius: '50%',
            animation: 'sfSpin 0.8s linear infinite',
          }}
        />
      ) : (
        icon && iconPosition === 'left' && <span style={{ display: 'inline-flex' }}>{icon}</span>
      )}
      {children}
      {!loading && icon && iconPosition === 'right' && (
        <span style={{ display: 'inline-flex' }}>{icon}</span>
      )}
    </button>
  );
};
