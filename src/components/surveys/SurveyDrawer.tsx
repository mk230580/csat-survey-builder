import React, { useState } from 'react';
import { X, Plus, Trash2, GripVertical, Check, HelpCircle } from 'lucide-react';
import { SurveyTemplate, Question, QuestionType } from '../../types';
import { Button } from '../common/Button';
import { Input } from '../common/Input';
import { Select } from '../common/Select';
import { Badge } from '../common/Badge';

export interface SurveyDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  template: SurveyTemplate | null;
  onSaveTemplate: (updated: SurveyTemplate) => void;
}

export const SurveyDrawer: React.FC<SurveyDrawerProps> = ({
  isOpen,
  onClose,
  template,
  onSaveTemplate,
}) => {
  if (!isOpen || !template) return null;

  const [title, setTitle] = useState(template.name);
  const [questions, setQuestions] = useState<Question[]>(
    template.questions || [
      { id: '1', text: 'How satisfied were you with your visit today?', type: 'rating' },
    ]
  );

  const typeOptions: { value: QuestionType; label: string }[] = [
    { value: 'rating', label: 'CSAT Rating (1 to 5 Stars)' },
    { value: 'nps', label: 'NPS Recommendation (0 to 10)' },
    { value: 'single', label: 'Single Choice (Radio)' },
    { value: 'multi', label: 'Multiple Choice (Checkboxes)' },
    { value: 'text', label: 'Open Free Text Comment' },
  ];

  const handleAddQuestion = () => {
    const newQ: Question = {
      id: `q-${Date.now()}`,
      text: 'New Question',
      type: 'rating',
    };
    setQuestions([...questions, newQ]);
  };

  const handleRemoveQuestion = (idx: number) => {
    setQuestions(questions.filter((_, i) => i !== idx));
  };

  const handleUpdateQuestion = (idx: number, updates: Partial<Question>) => {
    const newQs = [...questions];
    newQs[idx] = { ...newQs[idx], ...updates };
    setQuestions(newQs);
  };

  const handleSave = () => {
    onSaveTemplate({
      ...template,
      name: title,
      q: questions.length,
      questions,
    });
    onClose();
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 999,
        display: 'flex',
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0, 0, 0, 0.45)',
        backdropFilter: 'blur(3px)',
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
          height: '100%',
          backgroundColor: 'var(--sf-card-bg)',
          borderLeft: '1px solid var(--sf-border-strong)',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: 'var(--sf-shadow-xl)',
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '20px 24px',
            borderBottom: '1px solid var(--sf-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
              Edit Survey Questionnaire
            </h3>
            <span style={{ fontSize: '12px', color: 'var(--sf-foreground-muted)' }}>
              {questions.length} questions configured
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--sf-foreground-muted)',
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div style={{ padding: '24px', overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <Input
              label="Survey Name"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Post-Purchase CSAT (UK)"
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
              Questions List ({questions.length})
            </span>
            <Button variant="secondary" size="sm" icon={<Plus size={14} />} onClick={handleAddQuestion}>
              Add Question
            </Button>
          </div>

          {/* Question cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {questions.map((q, idx) => (
              <div
                key={q.id || idx}
                style={{
                  padding: '16px',
                  backgroundColor: 'var(--sf-background-secondary)',
                  border: '1px solid var(--sf-border)',
                  borderRadius: 'var(--sf-radius-lg)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span
                      style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        backgroundColor: 'var(--sf-primary)',
                        color: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '12px',
                        fontWeight: 700,
                      }}
                    >
                      {idx + 1}
                    </span>
                    <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--sf-foreground)' }}>
                      Question #{idx + 1}
                    </span>
                  </div>

                  {questions.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveQuestion(idx)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--sf-foreground-muted)',
                        cursor: 'pointer',
                        padding: '4px',
                      }}
                      title="Remove question"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>

                <Input
                  label="Question Prompt"
                  value={q.text}
                  onChange={(e) => handleUpdateQuestion(idx, { text: e.target.value })}
                />

                <Select
                  label="Response Type"
                  options={typeOptions}
                  value={q.type}
                  onChange={(e) => handleUpdateQuestion(idx, { type: e.target.value as QuestionType })}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            padding: '16px 24px',
            borderTop: '1px solid var(--sf-border)',
            backgroundColor: 'var(--sf-background-secondary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            gap: '12px',
          }}
        >
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSave}>
            Save Questionnaire
          </Button>
        </div>
      </div>
    </div>
  );
};
