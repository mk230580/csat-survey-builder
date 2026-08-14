import React from 'react';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
  active?: boolean;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <nav
      aria-label="Breadcrumb"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        fontSize: '13px',
        color: 'var(--sf-foreground-muted)',
        marginBottom: '16px',
      }}
    >
      {items.map((item, idx) => (
        <React.Fragment key={item.label}>
          {item.onClick && !item.active ? (
            <button
              type="button"
              onClick={item.onClick}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                color: 'var(--sf-foreground-secondary)',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: 500,
                textDecoration: 'none',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--sf-primary)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--sf-foreground-secondary)')}
            >
              {item.label}
            </button>
          ) : (
            <span
              style={{
                color: item.active ? 'var(--sf-foreground)' : 'var(--sf-foreground-muted)',
                fontWeight: item.active ? 600 : 500,
              }}
            >
              {item.label}
            </span>
          )}

          {idx < items.length - 1 && <ChevronRight size={14} color="var(--sf-border-strong)" />}
        </React.Fragment>
      ))}
    </nav>
  );
};
