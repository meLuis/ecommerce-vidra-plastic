import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

const STEPS = [
  { id: 1, label: 'Datos de contacto' },
  { id: 2, label: 'Envío' },
  { id: 3, label: 'Pago' },
];

interface CheckoutStepsProps {
  currentStep: number;
}

export function CheckoutSteps({ currentStep }: CheckoutStepsProps) {
  return (
    <div className="flex items-center justify-center gap-2 mb-8">
      {STEPS.map((step, index) => {
        const isCompleted = currentStep > step.id;
        const isCurrent = currentStep === step.id;

        return (
          <div key={step.id} className="flex items-center gap-2">
            <div className="flex flex-col items-center gap-1">
              <div
                className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors',
                  isCompleted && 'bg-[#0d9488] text-white',
                  isCurrent && 'bg-[#1e3a5f] text-white',
                  !isCompleted && !isCurrent && 'bg-muted text-muted-foreground'
                )}
              >
                {isCompleted ? <Check className="h-4 w-4" /> : step.id}
              </div>
              <span className={cn('text-xs hidden sm:block', isCurrent ? 'text-foreground font-medium' : 'text-muted-foreground')}>
                {step.label}
              </span>
            </div>
            {index < STEPS.length - 1 && (
              <div className={cn('w-16 h-0.5 mb-4', isCompleted ? 'bg-[#0d9488]' : 'bg-border')} />
            )}
          </div>
        );
      })}
    </div>
  );
}
