import React, { useState } from 'react';
import {
  Sparkles,
  X,
  Send,
  Bot,
  User,
  Lightbulb,
  CheckCircle2,
  TrendingUp,
  ArrowRight,
} from 'lucide-react';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';

export interface EvaAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ChatMessage {
  id: string;
  sender: 'eva' | 'user';
  text: string;
  timestamp: string;
  insights?: { title: string; desc: string; action?: string }[];
}

export const EvaAssistant: React.FC<EvaAssistantProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const [inputVal, setInputVal] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'eva',
      text: "Hello Priya! I'm EVA, your ServeFirst CX Copilot. I've analyzed your live survey feeds across all branches. How can I help optimize your satisfaction metrics today?",
      timestamp: 'Just now',
      insights: [
        {
          title: 'Checkout Survey Underperforming',
          desc: 'Response rate on Checkout Drop-off survey is 6.2%. Switching placement to bottom slide-in can increase completions by ~24%.',
          action: 'Adjust Placement',
        },
        {
          title: 'London Marble Arch CSAT Surge',
          desc: 'Staff helpfulness scored 4.92 / 5.0 this week following team training.',
        },
      ],
    },
  ]);
  const [thinking, setThinking] = useState(false);

  const suggestions = [
    'Why is Checkout Survey response rate low?',
    'Summarize sentiment drivers for London store',
    'Recommend optimal trigger delay for e-commerce CSAT',
    'Draft executive CX summary for Q3',
  ];

  const handleSend = (textToSend?: string) => {
    const query = textToSend || inputVal;
    if (!query.trim()) return;

    const userMsg: ChatMessage = {
      id: String(Date.now()),
      sender: 'user',
      text: query,
      timestamp: 'Just now',
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    setThinking(true);

    setTimeout(() => {
      let aiResponseText = '';
      let insights: { title: string; desc: string }[] | undefined = undefined;

      if (query.toLowerCase().includes('checkout')) {
        aiResponseText =
          "The Checkout Drop-off survey currently uses an exit-intent center modal which triggers before payment completion. I recommend switching to an 'After checkout confirmation' trigger with a 5-second delay and 'Bottom slide-in' placement.";
        insights = [
          {
            title: 'Recommended Action',
            desc: 'Update Step 3 placement in Checkout Survey to Bottom panel to avoid interrupting the payment funnel.',
          },
        ];
      } else if (query.toLowerCase().includes('london') || query.toLowerCase().includes('sentiment')) {
        aiResponseText =
          'London Marble Arch recorded 2,410 responses this month with a CSAT of 4.81 / 5. Top positive driver: staff greeting (94% satisfaction). Minor area for improvement: queue times during peak lunch hours (12:30–13:30).';
      } else {
        aiResponseText = `Based on current ServeFirst benchmark data for your UK retail locations, an automated 1-day send delay via SMS yields the highest response rate (42.1%) with an average completion time of under 45 seconds.`;
      }

      const aiMsg: ChatMessage = {
        id: String(Date.now() + 1),
        sender: 'eva',
        text: aiResponseText,
        timestamp: 'Just now',
        insights,
      };

      setMessages((prev) => [...prev, aiMsg]);
      setThinking(false);
    }, 900);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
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
          maxWidth: '460px',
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
            padding: '16px 20px',
            borderBottom: '1px solid var(--sf-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'linear-gradient(135deg, var(--sf-primary-subtle) 0%, var(--sf-card-bg) 100%)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '34px',
                height: '34px',
                borderRadius: 'var(--sf-radius)',
                backgroundColor: 'var(--sf-accent)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Sparkles size={18} />
            </div>
            <div>
              <h3 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--sf-foreground)' }}>
                EVA CX Intelligence Copilot
              </h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#16a34a' }} />
                <span style={{ fontSize: '11px', color: 'var(--sf-foreground-muted)' }}>Online & analyzing data feeds</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--sf-foreground-muted)',
              padding: '4px',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Message Thread */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {messages.map((msg) => {
            const isEva = msg.sender === 'eva';
            return (
              <div
                key={msg.id}
                style={{
                  display: 'flex',
                  gap: '10px',
                  alignSelf: isEva ? 'flex-start' : 'flex-end',
                  maxWidth: '90%',
                }}
              >
                {isEva && (
                  <div
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--sf-accent)',
                      color: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      marginTop: '2px',
                    }}
                  >
                    <Bot size={15} />
                  </div>
                )}

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div
                    style={{
                      padding: '12px 16px',
                      borderRadius: '16px',
                      borderBottomLeftRadius: isEva ? '4px' : '16px',
                      borderBottomRightRadius: !isEva ? '4px' : '16px',
                      backgroundColor: isEva ? 'var(--sf-background-secondary)' : 'var(--sf-primary)',
                      color: isEva ? 'var(--sf-foreground)' : '#ffffff',
                      fontSize: '13px',
                      lineHeight: 1.45,
                      border: isEva ? '1px solid var(--sf-border)' : 'none',
                    }}
                  >
                    {msg.text}
                  </div>

                  {msg.insights && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {msg.insights.map((ins, idx) => (
                        <div
                          key={idx}
                          style={{
                            padding: '10px 14px',
                            backgroundColor: 'var(--sf-card-bg)',
                            borderRadius: 'var(--sf-radius)',
                            border: '1px solid var(--sf-border-strong)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '4px',
                            fontSize: '12px',
                          }}
                        >
                          <div style={{ fontWeight: 700, color: 'var(--sf-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <Lightbulb size={13} /> {ins.title}
                          </div>
                          <div style={{ color: 'var(--sf-foreground-secondary)' }}>{ins.desc}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  <span style={{ fontSize: '10px', color: 'var(--sf-foreground-muted)', alignSelf: isEva ? 'flex-start' : 'flex-end' }}>
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            );
          })}

          {thinking && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--sf-foreground-muted)', fontSize: '12px' }}>
              <Sparkles size={14} className="animate-spin" /> EVA is querying customer analytics...
            </div>
          )}
        </div>

        {/* Suggestion Chips */}
        <div style={{ padding: '8px 16px', borderTop: '1px solid var(--sf-border)', display: 'flex', gap: '6px', overflowX: 'auto' }}>
          {suggestions.map((sug) => (
            <button
              key={sug}
              type="button"
              onClick={() => handleSend(sug)}
              style={{
                whiteSpace: 'nowrap',
                padding: '4px 10px',
                borderRadius: 'var(--sf-radius-full)',
                backgroundColor: 'var(--sf-background-secondary)',
                border: '1px solid var(--sf-border)',
                color: 'var(--sf-foreground-secondary)',
                fontSize: '11px',
                cursor: 'pointer',
              }}
            >
              {sug}
            </button>
          ))}
        </div>

        {/* Input Box */}
        <div
          style={{
            padding: '16px 20px',
            borderTop: '1px solid var(--sf-border)',
            backgroundColor: 'var(--sf-card-bg)',
            display: 'flex',
            gap: '8px',
          }}
        >
          <input
            style={{
              flex: 1,
              height: '40px',
              padding: '0 12px',
              borderRadius: 'var(--sf-radius)',
              border: '1px solid var(--sf-input-border)',
              backgroundColor: 'var(--sf-input-bg)',
              color: 'var(--sf-foreground)',
              fontSize: '13px',
              outline: 'none',
            }}
            placeholder="Ask EVA about campaigns, sentiment, or benchmarks..."
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSend();
            }}
          />
          <Button variant="primary" icon={<Send size={15} />} onClick={() => handleSend()}>
            Send
          </Button>
        </div>
      </div>
    </div>
  );
};
