import React from 'react';
import { Check } from 'lucide-react';

export interface StepItem {
  n: number;
  label: string;
  note?: string;
}

export interface StepperProps {
  steps: StepItem[];
  currentStep: number;
  onStepClick?: (step: number) => void;
}

export const Stepper: React.FC<StepperProps> = ({
  steps,
  currentStep,
  onStepClick,
}) => {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        position: 'relative',
      }}
    >
      {steps.map((step, idx) => {
        const isComplete = step.n < currentStep;
        const isCurrent = step.n === currentStep;
        const isUpcoming = step.n > currentStep;

        return (
          <React.Fragment key={step.n}>
            {/* Step node */}
            <button
              type="button"
              disabled={isUpcoming}
              onClick={() => onStepClick && onStepClick(step.n)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                background: 'transparent',
                border: 'none',
                cursor: isUpcoming ? 'default' : 'pointer',
                padding: '8px 12px',
                borderRadius: 'var(--sf-radius)',
                transition: 'all var(--sf-transition-fast)',
                textAlign: 'left',
              }}
            >
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: '13px',
                  backgroundColor: isComplete
                    ? 'var(--sf-color-success)'
                    : isCurrent
                    ? 'var(--sf-primary)'
                    : 'var(--sf-background-tertiary)',
                  color: isComplete || isCurrent ? '#ffffff' : 'var(--sf-foreground-muted)',
                  boxShadow: isCurrent ? '0 0 0 3px var(--sf-primary-muted)' : 'none',
                  flexShrink: 0,
                  transition: 'all var(--sf-transition-fast)',
                }}
              >
                {isComplete ? <Check size={16} strokeWidth={3} /> : step.n}
              </div>

              <div>
                <div
                  style={{
                    fontSize: '14px',
                    fontWeight: isCurrent ? 700 : 500,
                    color: isCurrent
                      ? 'var(--sf-foreground)'
                      : isComplete
                      ? 'var(--sf-foreground-secondary)'
                      : 'var(--sf-foreground-muted)',
                    lineHeight: 1.2,
                  }}
                >
                  {step.label}
                </div>
                {step.note && (
                  <div
                    style={{
                      fontSize: '12px',
                      color: 'var(--sf-foreground-muted)',
                      marginTop: '2px',
                    }}
                  >
                    {step.note}
                  </div>
                )}
              </div>
            </button>

            {/* Connecting line */}
            {idx < steps.length - 1 && (
              <div
                style={{
                  flex: 1,
                  height: '2px',
                  backgroundColor: isComplete ? 'var(--sf-color-success)' : 'var(--sf-border)',
                  margin: '0 8px',
                  transition: 'background-color var(--sf-transition-fast)',
                }}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};
