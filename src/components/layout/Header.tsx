import React, { useState } from 'react';
import { Search, Bell, Sparkles, Plus, CheckCircle, AlertTriangle, MessageCircle, X } from 'lucide-react';
import { NotificationItem } from '../../types';
import { Button } from '../common/Button';

export interface HeaderProps {
  notifications: NotificationItem[];
  onOpenCommand: () => void;
  onOpenEva: () => void;
  onNewCampaign: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  notifications,
  onOpenCommand,
  onOpenEva,
  onNewCampaign,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const unreadCount = notifications.filter((n) => n.unread).length;

  const renderToneIcon = (tone: string) => {
    switch (tone) {
      case 'warning':
        return <AlertTriangle size={16} color="var(--sf-color-warning-text)" />;
      case 'success':
        return <CheckCircle size={16} color="var(--sf-color-success-text)" />;
      default:
        return <MessageCircle size={16} color="var(--sf-primary)" />;
    }
  };

  return (
    <header
      style={{
        height: '56px',
        backgroundColor: 'var(--sf-header-bg)',
        borderBottom: '1px solid var(--sf-header-border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
        gap: '16px',
        flexShrink: 0,
        position: 'relative',
        zIndex: 10,
      }}
    >
      {/* Search Bar / Command Trigger */}
      <button
        type="button"
        onClick={onOpenCommand}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          height: '36px',
          width: '320px',
          padding: '0 12px',
          borderRadius: 'var(--sf-radius)',
          backgroundColor: 'var(--sf-header-search-bg)',
          border: '1px solid var(--sf-header-border)',
          color: 'var(--sf-header-fg-muted)',
          fontSize: '13px',
          cursor: 'pointer',
          textAlign: 'left',
          transition: 'all var(--sf-transition-fast)',
        }}
      >
        <Search size={16} color="var(--sf-header-fg-muted)" />
        <span style={{ flex: 1 }}>Search campaigns, surveys, data...</span>
        <kbd
          style={{
            fontSize: '11px',
            fontFamily: 'var(--sf-font-mono)',
            padding: '2px 6px',
            backgroundColor: 'var(--sf-background-tertiary)',
            borderRadius: 'var(--sf-radius-xs)',
            color: 'var(--sf-header-kbd)',
            border: '1px solid var(--sf-border)',
          }}
        >
          ⌘K
        </kbd>
      </button>

      {/* Right controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {/* Ask Eva Pill */}
        <button
          type="button"
          onClick={onOpenEva}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            height: '36px',
            padding: '0 14px',
            borderRadius: 'var(--sf-radius-full)',
            backgroundColor: 'var(--sf-header-eva-bg)',
            border: '1px solid var(--sf-header-eva-border)',
            color: 'var(--sf-header-eva-fg)',
            fontSize: '13px',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all var(--sf-transition-fast)',
          }}
        >
          <Sparkles size={16} color="var(--sf-header-eva-icon)" />
          <span>Ask EVA</span>
        </button>

        {/* Notifications Dropdown Trigger */}
        <div style={{ position: 'relative' }}>
          <button
            type="button"
            onClick={() => setShowNotifications(!showNotifications)}
            style={{
              position: 'relative',
              width: '36px',
              height: '36px',
              borderRadius: 'var(--sf-radius)',
              backgroundColor: showNotifications ? 'var(--sf-background-tertiary)' : 'transparent',
              border: '1px solid var(--sf-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--sf-header-fg)',
              cursor: 'pointer',
              transition: 'all var(--sf-transition-fast)',
            }}
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '6px',
                  right: '6px',
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--sf-color-danger)',
                }}
              />
            )}
          </button>

          {/* Notifications Panel */}
          {showNotifications && (
            <div
              className="animate-slide-down"
              style={{
                position: 'absolute',
                top: '46px',
                right: 0,
                width: '340px',
                backgroundColor: 'var(--sf-card-bg)',
                borderRadius: 'var(--sf-radius-lg)',
                border: '1px solid var(--sf-border-strong)',
                boxShadow: 'var(--sf-header-pop-shadow)',
                zIndex: 100,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  padding: '14px 16px',
                  borderBottom: '1px solid var(--sf-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
                    Notifications
                  </span>
                  {unreadCount > 0 && (
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 700,
                        backgroundColor: 'var(--sf-primary-muted)',
                        color: 'var(--sf-brand-700)',
                        padding: '1px 6px',
                        borderRadius: 'var(--sf-radius-full)',
                      }}
                    >
                      {unreadCount} new
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setShowNotifications(false)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--sf-foreground-muted)' }}
                >
                  <X size={16} />
                </button>
              </div>

              <div style={{ maxHeight: '320px', overflowY: 'auto' }}>
                {notifications.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      padding: '12px 16px',
                      borderBottom: '1px solid var(--sf-header-row-border)',
                      backgroundColor: item.unread ? 'var(--sf-header-unread-bg)' : 'transparent',
                      display: 'flex',
                      gap: '12px',
                    }}
                  >
                    <div style={{ marginTop: '2px', flexShrink: 0 }}>{renderToneIcon(item.tone)}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--sf-foreground)' }}>
                        {item.title}
                      </div>
                      <div style={{ fontSize: '12px', color: 'var(--sf-foreground-secondary)', marginTop: '2px' }}>
                        {item.body}
                      </div>
                      <div style={{ fontSize: '11px', color: 'var(--sf-foreground-muted)', marginTop: '4px' }}>
                        {item.time}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* New Campaign CTA */}
        <Button variant="primary" size="md" icon={<Plus size={16} />} onClick={onNewCampaign}>
          New Campaign
        </Button>
      </div>
    </header>
  );
};
