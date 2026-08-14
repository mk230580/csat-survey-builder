import React from 'react';
import {
  MessageSquare,
  Globe,
  Smartphone,
  Mail,
  Check,
  Clock,
  Sparkles,
  HelpCircle,
} from 'lucide-react';
import { ChannelType, SurveyTemplate } from '../../types';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';

export interface Step1SurveyProps {
  selectedChannel: ChannelType | null;
  onSelectChannel: (channel: ChannelType) => void;
  selectedTemplate: string | null;
  onSelectTemplate: (templateId: string) => void;
  templates: SurveyTemplate[];
  onOpenQuestionDrawer: (template: SurveyTemplate) => void;
}

export const Step1Survey: React.FC<Step1SurveyProps> = ({
  selectedChannel,
  onSelectChannel,
  selectedTemplate,
  onSelectTemplate,
  templates,
  onOpenQuestionDrawer,
}) => {
  const channels: { id: ChannelType; title: string; desc: string; icon: React.ReactNode; cap: string }[] = [
    {
      id: 'sms',
      title: 'SMS Text Message',
      desc: 'High-open rate mobile surveys via Twilio. Instant delivery to customer handsets.',
      icon: <MessageSquare size={22} color="#2563eb" />,
      cap: 'Up to 5 questions',
    },
    {
      id: 'whatsapp',
      title: 'WhatsApp Business',
      desc: 'Rich interactive messaging with buttons and brand profile verification.',
      icon: <MessageSquare size={22} color="#16a34a" />,
      cap: 'Up to 5 questions',
    },
    {
      id: 'web',
      title: 'Website On-Site Widget',
      desc: 'Non-intrusive embedded survey widgets on your e-commerce or customer portal.',
      icon: <Globe size={22} color="#9341df" />,
      cap: 'Up to 10 questions',
    },
    {
      id: 'app',
      title: 'In-App Mobile (iOS / Android)',
      desc: 'Native in-app modal or bottom sheet triggered after in-app actions.',
      icon: <Smartphone size={22} color="#ea580c" />,
      cap: 'Up to 8 questions',
    },
    {
      id: 'email',
      title: 'Email Campaign',
      desc: 'Comprehensive post-service feedback forms with detailed rating criteria.',
      icon: <Mail size={22} color="#4a2257" />,
      cap: 'Up to 15 questions',
    },
  ];

  // Filter compatible templates based on selected channel
  const filteredTemplates = selectedChannel
    ? templates.filter((t) => t.ch.includes(selectedChannel))
    : templates;

  const currentTmpl = templates.find((t) => t.id === selectedTemplate);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {/* 1. Channel Selector */}
      <div>
        <div style={{ marginBottom: '16px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
            1. Select Delivery Channel
          </h3>
          <p style={{ fontSize: '13px', color: 'var(--sf-foreground-secondary)', marginTop: '4px' }}>
            The delivery channel decides the survey presentation format, interaction rate, and question caps.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '16px',
          }}
        >
          {channels.map((ch) => {
            const isSelected = selectedChannel === ch.id;
            return (
              <div
                key={ch.id}
                onClick={() => onSelectChannel(ch.id)}
                style={{
                  padding: '20px',
                  borderRadius: 'var(--sf-radius-lg)',
                  border: `2px solid ${isSelected ? 'var(--sf-primary)' : 'var(--sf-card-border)'}`,
                  backgroundColor: isSelected ? 'var(--sf-primary-subtle)' : 'var(--sf-card-bg)',
                  boxShadow: isSelected ? 'var(--sf-shadow-sm)' : 'var(--sf-shadow-xs)',
                  cursor: 'pointer',
                  transition: 'all var(--sf-transition-fast)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  position: 'relative',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: 'var(--sf-radius)',
                      backgroundColor: 'var(--sf-background-tertiary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {ch.icon}
                  </div>
                  {isSelected && (
                    <div
                      style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        backgroundColor: 'var(--sf-primary)',
                        color: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Check size={14} strokeWidth={3} />
                    </div>
                  )}
                </div>

                <div>
                  <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
                    {ch.title}
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--sf-foreground-secondary)', marginTop: '4px', lineHeight: 1.4 }}>
                    {ch.desc}
                  </div>
                </div>

                <div style={{ marginTop: 'auto', paddingTop: '8px' }}>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 600,
                      color: 'var(--sf-foreground-muted)',
                      backgroundColor: 'var(--sf-background-tertiary)',
                      padding: '3px 8px',
                      borderRadius: 'var(--sf-radius-full)',
                    }}
                  >
                    {ch.cap}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Template Selector */}
      <div>
        <div style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
              2. Choose Survey Questionnaire
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--sf-foreground-secondary)', marginTop: '4px' }}>
              Select a pre-built ServeFirst benchmark questionnaire or customize your own questions.
            </p>
          </div>
          {selectedChannel && (
            <Badge variant="primary">
              Showing {filteredTemplates.length} compatible templates
            </Badge>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
          {filteredTemplates.map((t) => {
            const isSelected = selectedTemplate === t.id;
            return (
              <Card
                key={t.id}
                selected={isSelected}
                hoverable
                onClick={() => onSelectTemplate(t.id)}
                style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                  <div>
                    <span style={{ fontSize: '16px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
                      {t.name}
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                      <Badge variant={t.source === 'ServeFirst' ? 'primary' : 'gray'}>
                        {t.source}
                      </Badge>
                      <span style={{ fontSize: '12px', color: 'var(--sf-foreground-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Clock size={12} /> {t.time}
                      </span>
                    </div>
                  </div>
                  {isSelected && (
                    <div
                      style={{
                        width: '22px',
                        height: '22px',
                        borderRadius: '50%',
                        backgroundColor: 'var(--sf-primary)',
                        color: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Check size={14} strokeWidth={3} />
                    </div>
                  )}
                </div>

                <p style={{ fontSize: '13px', color: 'var(--sf-foreground-secondary)', lineHeight: 1.4 }}>
                  {t.desc}
                </p>

                <div
                  style={{
                    borderTop: '1px solid var(--sf-border)',
                    paddingTop: '12px',
                    marginTop: 'auto',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--sf-foreground-muted)' }}>
                    {t.q} {t.q === 1 ? 'Question' : 'Questions'}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenQuestionDrawer(t);
                    }}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--sf-primary)',
                      fontSize: '12px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      padding: 0,
                    }}
                  >
                    Edit Questions →
                  </button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* 3. Selected Questionnaire Preview */}
      {currentTmpl && currentTmpl.questions && (
        <div
          style={{
            backgroundColor: 'var(--sf-card-bg)',
            border: '1px solid var(--sf-card-border)',
            borderRadius: 'var(--sf-radius-lg)',
            padding: '20px 24px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <h4 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
              Questions in "{currentTmpl.name}" ({currentTmpl.questions.length})
            </h4>
            <button
              type="button"
              onClick={() => onOpenQuestionDrawer(currentTmpl)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--sf-primary)',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Configure or Add Questions
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {currentTmpl.questions.map((q, idx) => (
              <div
                key={q.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '10px 14px',
                  backgroundColor: 'var(--sf-background-secondary)',
                  borderRadius: 'var(--sf-radius)',
                  border: '1px solid var(--sf-border)',
                }}
              >
                <span
                  style={{
                    width: '22px',
                    height: '22px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--sf-primary-muted)',
                    color: 'var(--sf-brand-700)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '11px',
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  {idx + 1}
                </span>
                <span style={{ fontSize: '13px', color: 'var(--sf-foreground)', flex: 1 }}>
                  {q.text}
                </span>
                <Badge variant="gray">
                  {q.type.toUpperCase()}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
