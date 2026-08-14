import React, { useState } from 'react';
import { Plus, Search, Clock, Edit3, ArrowRight, MessageSquare, Globe, Smartphone, Mail } from 'lucide-react';
import { SurveyTemplate, ChannelType } from '../../types';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { Card } from '../common/Card';
import { Input } from '../common/Input';

export interface SurveysListProps {
  templates: SurveyTemplate[];
  onUseTemplate: (template: SurveyTemplate) => void;
  onEditTemplate: (template: SurveyTemplate) => void;
  onNewTemplate: () => void;
}

export const SurveysList: React.FC<SurveysListProps> = ({
  templates,
  onUseTemplate,
  onEditTemplate,
  onNewTemplate,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = templates.filter((t) =>
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.desc.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderChannelIcon = (ch: ChannelType) => {
    switch (ch) {
      case 'sms':
        return <span key={ch} title="SMS"><MessageSquare size={14} color="#2563eb" /></span>;
      case 'whatsapp':
        return <span key={ch} title="WhatsApp"><MessageSquare size={14} color="#16a34a" /></span>;
      case 'web':
        return <span key={ch} title="Web Widget"><Globe size={14} color="#9341df" /></span>;
      case 'app':
        return <span key={ch} title="In-App Mobile"><Smartphone size={14} color="#ea580c" /></span>;
      case 'email':
        return <span key={ch} title="Email"><Mail size={14} color="#4a2257" /></span>;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header toolbar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div style={{ width: '320px' }}>
          <Input
            placeholder="Search survey questionnaires..."
            icon={<Search size={16} />}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <Button variant="primary" icon={<Plus size={16} />} onClick={onNewTemplate}>
          Create New Survey
        </Button>
      </div>

      {/* Grid of Surveys */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
        {filtered.map((tmpl) => (
          <Card key={tmpl.id} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <div>
                <h3 style={{ fontSize: '17px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
                  {tmpl.name}
                </h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' }}>
                  <Badge variant={tmpl.source === 'ServeFirst' ? 'primary' : 'gray'}>
                    {tmpl.source}
                  </Badge>
                  <span style={{ fontSize: '12px', color: 'var(--sf-foreground-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Clock size={12} /> {tmpl.time}
                  </span>
                  <span style={{ fontSize: '12px', color: 'var(--sf-foreground-muted)' }}>
                    · {tmpl.q} {tmpl.q === 1 ? 'question' : 'questions'}
                  </span>
                </div>
              </div>
            </div>

            <p style={{ fontSize: '13px', color: 'var(--sf-foreground-secondary)', lineHeight: 1.45, flex: 1 }}>
              {tmpl.desc}
            </p>

            {/* Questions preview */}
            {tmpl.questions && (
              <div
                style={{
                  backgroundColor: 'var(--sf-background-secondary)',
                  padding: '10px 12px',
                  borderRadius: 'var(--sf-radius)',
                  fontSize: '12px',
                  color: 'var(--sf-foreground-secondary)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                }}
              >
                <span style={{ fontWeight: 600, color: 'var(--sf-foreground-muted)', fontSize: '11px', textTransform: 'uppercase' }}>
                  Sample Question:
                </span>
                <span style={{ fontStyle: 'italic', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  "{tmpl.questions[0]?.text}"
                </span>
              </div>
            )}

            {/* Compatible Channels */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', borderTop: '1px solid var(--sf-border)', paddingTop: '12px' }}>
              <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--sf-foreground-muted)' }}>
                Channels:
              </span>
              <div style={{ display: 'flex', gap: '6px' }}>
                {tmpl.ch.map((c) => renderChannelIcon(c))}
              </div>

              <div style={{ marginLeft: 'auto', display: 'flex', gap: '8px' }}>
                <Button variant="ghost" size="sm" icon={<Edit3 size={13} />} onClick={() => onEditTemplate(tmpl)}>
                  Edit
                </Button>
                <Button variant="primary" size="sm" icon={<ArrowRight size={13} />} iconPosition="right" onClick={() => onUseTemplate(tmpl)}>
                  Use
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
