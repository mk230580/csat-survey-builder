import React from 'react';
import {
  Megaphone,
  ClipboardList,
  BarChart3,
  Database,
  MessageSquare,
  Globe,
  Sparkles,
  Sun,
  Moon,
  Building2,
  ChevronRight,
} from 'lucide-react';

export interface SidebarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  onOpenEva: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  tenant: 'default' | 'aramark';
  onToggleTenant: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  onNavigate,
  onOpenEva,
  theme,
  onToggleTheme,
  tenant,
  onToggleTenant,
}) => {
  const navSections = [
    {
      title: 'Customer Experience',
      items: [
        { id: 'campaigns', label: 'Campaigns', icon: <Megaphone size={18} />, badge: '6' },
        { id: 'surveys', label: 'Surveys Library', icon: <ClipboardList size={18} /> },
        { id: 'analytics', label: 'Analytics & CSAT', icon: <BarChart3 size={18} /> },
      ],
    },
    {
      title: 'Integrations & Channels',
      items: [
        { id: 'ds', label: 'Data Sources', icon: <Database size={18} /> },
        { id: 'channels', label: 'SMS & WhatsApp', icon: <MessageSquare size={18} /> },
        { id: 'widget', label: 'Website Widget', icon: <Globe size={18} /> },
      ],
    },
  ];

  return (
    <aside
      style={{
        width: '260px',
        height: '100%',
        backgroundColor: 'var(--sf-nav-bg)',
        borderRight: '1px solid var(--sf-nav-border)',
        display: 'flex',
        flexDirection: 'column',
        color: 'var(--sf-nav-fg)',
        flexShrink: 0,
        zIndex: 20,
      }}
    >
      {/* Brand Header */}
      <div
        style={{
          height: '64px',
          padding: '0 20px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          borderBottom: '1px solid var(--sf-nav-divider)',
        }}
      >
        <div
          style={{
            width: '34px',
            height: '34px',
            borderRadius: 'var(--sf-radius)',
            backgroundColor: tenant === 'aramark' ? '#ef4444' : 'var(--sf-brand-500)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--sf-nav-logo-shadow)',
            color: '#ffffff',
            fontWeight: 800,
            fontSize: '18px',
            letterSpacing: '-0.05em',
          }}
        >
          SF
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: '15px', fontWeight: 700, letterSpacing: '-0.01em', color: 'var(--sf-nav-fg)' }}>
            ServeFirst
          </span>
          <span style={{ fontSize: '11px', color: 'var(--sf-nav-fg-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            {tenant === 'aramark' ? 'Aramark Tenant' : 'CX Intelligence'}
          </span>
        </div>
      </div>

      {/* Eva AI Quick Launch Card */}
      <div style={{ padding: '16px' }}>
        <button
          type="button"
          onClick={onOpenEva}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 14px',
            borderRadius: 'var(--sf-radius-lg)',
            background: 'linear-gradient(135deg, rgba(147,65,223,0.18) 0%, rgba(218,53,255,0.1) 100%)',
            border: '1px solid rgba(183, 128, 216, 0.3)',
            color: '#ffffff',
            cursor: 'pointer',
            textAlign: 'left',
            transition: 'all var(--sf-transition-fast)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '28px',
                height: '28px',
                borderRadius: 'var(--sf-radius-sm)',
                backgroundColor: 'var(--sf-accent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
              }}
            >
              <Sparkles size={16} />
            </div>
            <div>
              <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--sf-nav-fg)' }}>
                Ask EVA AI
              </div>
              <div style={{ fontSize: '11px', color: 'var(--sf-nav-accent-soft)' }}>
                Insights & Report Copilot
              </div>
            </div>
          </div>
          <ChevronRight size={16} color="var(--sf-nav-accent)" />
        </button>
      </div>

      {/* Navigation Sections */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 12px 16px' }}>
        {navSections.map((sec) => (
          <div key={sec.title} style={{ marginBottom: '20px' }}>
            <div
              style={{
                fontSize: '11px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: 'var(--sf-nav-section)',
                padding: '8px 12px',
              }}
            >
              {sec.title}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {sec.items.map((item) => {
                const isActive = currentView === item.id || (item.id === 'campaigns' && currentView === 'builder');
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '10px 12px',
                      borderRadius: 'var(--sf-radius)',
                      border: 'none',
                      backgroundColor: isActive ? 'var(--sf-nav-active)' : 'transparent',
                      color: isActive ? 'var(--sf-nav-accent)' : 'var(--sf-nav-fg-secondary)',
                      cursor: 'pointer',
                      fontSize: '14px',
                      fontWeight: isActive ? 600 : 500,
                      textAlign: 'left',
                      transition: 'all var(--sf-transition-fast)',
                      width: '100%',
                    }}
                  >
                    <span style={{ color: isActive ? 'var(--sf-nav-accent)' : 'var(--sf-nav-fg-muted)' }}>
                      {item.icon}
                    </span>
                    <span style={{ flex: 1 }}>{item.label}</span>
                    {item.badge && (
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: 700,
                          padding: '1px 6px',
                          borderRadius: 'var(--sf-radius-full)',
                          backgroundColor: 'var(--sf-nav-badge-bg)',
                          border: '1px solid var(--sf-nav-badge-border)',
                          color: 'var(--sf-nav-accent)',
                        }}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Footer controls & Profile */}
      <div
        style={{
          padding: '16px',
          borderTop: '1px solid var(--sf-nav-divider)',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          backgroundColor: 'var(--sf-nav-surface)',
        }}
      >
        {/* Switchers */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
          <button
            type="button"
            title="Toggle theme (Light / Dark)"
            onClick={onToggleTheme}
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              height: '32px',
              borderRadius: 'var(--sf-radius)',
              background: 'var(--sf-nav-hover)',
              border: '1px solid var(--sf-nav-border)',
              color: 'var(--sf-nav-fg-secondary)',
              cursor: 'pointer',
              fontSize: '12px',
              fontWeight: 500,
            }}
          >
            {theme === 'dark' ? <Moon size={14} /> : <Sun size={14} />}
            {theme === 'dark' ? 'Dark' : 'Light'}
          </button>

          <button
            type="button"
            title="Toggle Tenant (Default / Aramark)"
            onClick={onToggleTenant}
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              height: '32px',
              borderRadius: 'var(--sf-radius)',
              background: tenant === 'aramark' ? 'rgba(239, 68, 68, 0.2)' : 'var(--sf-nav-hover)',
              border: `1px solid ${tenant === 'aramark' ? '#ef4444' : 'var(--sf-nav-border)'}`,
              color: tenant === 'aramark' ? '#ff8872' : 'var(--sf-nav-fg-secondary)',
              cursor: 'pointer',
              fontSize: '12px',
              fontWeight: 500,
            }}
          >
            <Building2 size={14} />
            {tenant === 'aramark' ? 'Aramark' : 'Tenant'}
          </button>
        </div>

        {/* User Card */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '36px',
              height: '36px',
              borderRadius: 'var(--sf-radius-full)',
              backgroundColor: 'var(--sf-brand-500)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: '13px',
              color: '#ffffff',
            }}
          >
            PR
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0, flex: 1 }}>
            <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--sf-nav-fg)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              Priya Raman
            </span>
            <span style={{ fontSize: '11px', color: 'var(--sf-nav-fg-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              Head of CX Ops
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
};
