import React, { useState, useEffect } from 'react';
import {
  Search,
  Megaphone,
  ClipboardList,
  BarChart3,
  Database,
  MessageSquare,
  Globe,
  Plus,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { Modal } from '../common/Modal';

export interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: string) => void;
  onNewCampaign: () => void;
  onOpenEva: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onNewCampaign,
  onOpenEva,
}) => {
  const [search, setSearch] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const actions = [
    {
      category: 'Actions',
      items: [
        { id: 'new-campaign', label: 'Create New Campaign', icon: <Plus size={16} />, onClick: () => { onClose(); onNewCampaign(); } },
        { id: 'ask-eva', label: 'Ask EVA AI Copilot', icon: <Sparkles size={16} color="var(--sf-accent)" />, onClick: () => { onClose(); onOpenEva(); } },
      ],
    },
    {
      category: 'Navigation',
      items: [
        { id: 'nav-campaigns', label: 'Campaigns Dashboard', icon: <Megaphone size={16} />, onClick: () => { onClose(); onNavigate('campaigns'); } },
        { id: 'nav-surveys', label: 'Surveys Library & Questions', icon: <ClipboardList size={16} />, onClick: () => { onClose(); onNavigate('surveys'); } },
        { id: 'nav-analytics', label: 'Analytics & CSAT Scores', icon: <BarChart3 size={16} />, onClick: () => { onClose(); onNavigate('analytics'); } },
        { id: 'nav-ds', label: 'Data Sources & POS Connectors', icon: <Database size={16} />, onClick: () => { onClose(); onNavigate('ds'); } },
        { id: 'nav-channels', label: 'SMS & WhatsApp Channel Settings', icon: <MessageSquare size={16} />, onClick: () => { onClose(); onNavigate('channels'); } },
        { id: 'nav-widget', label: 'Website On-Site Widget Setup', icon: <Globe size={16} />, onClick: () => { onClose(); onNavigate('widget'); } },
      ],
    },
  ];

  const filteredActions = actions.map((group) => ({
    ...group,
    items: group.items.filter((item) =>
      item.label.toLowerCase().includes(search.toLowerCase())
    ),
  })).filter((group) => group.items.length > 0);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10000,
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        paddingTop: '100px',
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        backdropFilter: 'blur(4px)',
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="animate-slide-down"
        style={{
          width: '100%',
          maxWidth: '560px',
          backgroundColor: 'var(--sf-card-bg)',
          borderRadius: 'var(--sf-radius-xl)',
          border: '1px solid var(--sf-card-border)',
          boxShadow: 'var(--sf-shadow-xl)',
          overflow: 'hidden',
        }}
      >
        {/* Search Input */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '16px 20px',
            borderBottom: '1px solid var(--sf-border)',
          }}
        >
          <Search size={20} color="var(--sf-foreground-muted)" />
          <input
            autoFocus
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              backgroundColor: 'transparent',
              fontSize: '16px',
              color: 'var(--sf-foreground)',
              fontFamily: 'var(--sf-font-sans)',
            }}
            placeholder="Type a command, page name, or action..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <kbd
            style={{
              fontSize: '11px',
              fontFamily: 'var(--sf-font-mono)',
              padding: '2px 6px',
              backgroundColor: 'var(--sf-background-tertiary)',
              borderRadius: 'var(--sf-radius-xs)',
              color: 'var(--sf-foreground-muted)',
              border: '1px solid var(--sf-border)',
            }}
          >
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div style={{ maxHeight: '360px', overflowY: 'auto', padding: '12px' }}>
          {filteredActions.length > 0 ? (
            filteredActions.map((group) => (
              <div key={group.category} style={{ marginBottom: '12px' }}>
                <div
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: 'var(--sf-foreground-muted)',
                    padding: '6px 10px',
                  }}
                >
                  {group.category}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  {group.items.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.onClick}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '10px 12px',
                        borderRadius: 'var(--sf-radius)',
                        border: 'none',
                        backgroundColor: 'transparent',
                        color: 'var(--sf-foreground)',
                        fontSize: '14px',
                        cursor: 'pointer',
                        textAlign: 'left',
                        transition: 'all var(--sf-transition-fast)',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = 'var(--sf-background-secondary)';
                        e.currentTarget.style.color = 'var(--sf-primary)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.color = 'var(--sf-foreground)';
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        {item.icon}
                        <span>{item.label}</span>
                      </div>
                      <ArrowRight size={14} color="var(--sf-foreground-muted)" />
                    </button>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div style={{ padding: '24px', textAlign: 'center', color: 'var(--sf-foreground-muted)', fontSize: '13px' }}>
              No commands matching "{search}"
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
