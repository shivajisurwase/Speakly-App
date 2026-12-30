"use client"

import * as React from 'react';
import { cn } from '@/lib/utils';


interface StepperContextValue {
  value: number;
  setValue: (v: number) => void;
  indicators?: { completed?: React.ReactNode; loading?: React.ReactNode };
}

const StepperContext = React.createContext<StepperContextValue>({
  value: 1,
  setValue: () => {},
});

const useStepperContext = () => React.useContext(StepperContext);

interface StepperItemContextValue {
  step: number;
  status: 'completed' | 'active' | 'pending';
}

const StepperItemContext = React.createContext<StepperItemContextValue>({
  step: 1,
  status: 'pending',
});

const useStepperItemContext = () => React.useContext(StepperItemContext);


interface StepperProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultValue?: number;
  value?: number;
  onValueChange?: (value: number) => void;
  indicators?: { completed?: React.ReactNode; loading?: React.ReactNode };
}

const Stepper = React.forwardRef<HTMLDivElement, StepperProps>(
  ({ defaultValue = 1, value: controlled, onValueChange, indicators, className, children, ...props }, ref) => {
    const [internal, setInternal] = React.useState(defaultValue);
    const value = controlled ?? internal;
    const setValue = (v: number) => { setInternal(v); onValueChange?.(v); };
    return (
      <StepperContext.Provider value={{ value, setValue, indicators }}>
        <div ref={ref} className={cn('', className)} {...props}>{children}</div>
      </StepperContext.Provider>
    );
  }
);
Stepper.displayName = 'Stepper';


const StepperNav = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('flex items-center w-full', className)} {...props} />
  )
);
StepperNav.displayName = 'StepperNav';


interface StepperItemProps extends React.HTMLAttributes<HTMLDivElement> {
  step: number;
}

const StepperItem = React.forwardRef<HTMLDivElement, StepperItemProps>(
  ({ step, className, children, ...props }, ref) => {
    const { value } = useStepperContext();
    const status = step < value ? 'completed' : step === value ? 'active' : 'pending';
    return (
      <StepperItemContext.Provider value={{ step, status }}>
        <div ref={ref} data-status={status} className={cn('flex items-center', className)} {...props}>
          {children}
        </div>
      </StepperItemContext.Provider>
    );
  }
);
StepperItem.displayName = 'StepperItem';


const StepperTrigger = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ className, onClick, children, ...props }, ref) => {
    const { setValue } = useStepperContext();
    const { step, status } = useStepperItemContext();
    return (
      <button
        ref={ref}
        type="button"
        aria-current={status === 'active' ? 'step' : undefined}
        className={cn(
          'flex items-center outline-none rounded-sm focus-visible:ring-2 focus-visible:ring-ring cursor-pointer',
          className
        )}
        onClick={(e) => { setValue(step); onClick?.(e); }}
        {...props}
      >
        {children}
      </button>
    );
  }
);
StepperTrigger.displayName = 'StepperTrigger';


const StepperIndicator = React.forwardRef<HTMLSpanElement, React.HTMLAttributes<HTMLSpanElement>>(
  ({ className, children, ...props }, ref) => {
    const { status } = useStepperItemContext();
    return (
      <span
        ref={ref}
        className={cn(
          'w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold border-2 flex-shrink-0 transition-all duration-200',
          status === 'completed'
            ? 'bg-transparent border-muted-foreground/40 text-muted-foreground'
            : status === 'active'
            ? 'bg-info border-info text-on-brand-blue'
            : 'bg-transparent border-muted-foreground/40 text-muted-foreground',
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);
StepperIndicator.displayName = 'StepperIndicator';


const StepperTitle = React.forwardRef<HTMLSpanElement, React.HTMLAttributes<HTMLSpanElement>>(
  ({ className, ...props }, ref) => {
    const { status } = useStepperItemContext();
    return (
      <span
        ref={ref}
        className={cn(
          'text-sm font-semibold leading-tight',
          status === 'active'
            ? 'text-info-text'
            : 'text-muted-foreground',
          className
        )}
        {...props}
      />
    );
  }
);
StepperTitle.displayName = 'StepperTitle';


const StepperDescription = React.forwardRef<HTMLSpanElement, React.HTMLAttributes<HTMLSpanElement>>(
  ({ className, ...props }, ref) => {
    const { status } = useStepperItemContext();
    return (
      <span
        ref={ref}
        className={cn(
          'text-xs leading-tight',
          status === 'active' ? 'text-info-text' : 'text-muted-foreground',
          className
        )}
        {...props}
      />
    );
  }
);
StepperDescription.displayName = 'StepperDescription';


const StepperSeparator = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    const { status } = useStepperItemContext();
    return (
      <div
        ref={ref}
        role="separator"
        aria-orientation="horizontal"
        className={cn(
          'flex-1 h-px transition-colors duration-200',
          status === 'completed' ? 'bg-foreground/60' : 'bg-muted-foreground/25',
          className
        )}
        {...props}
      />
    );
  }
);
StepperSeparator.displayName = 'StepperSeparator';


const StepperPanel = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('', className)} {...props} />
  )
);
StepperPanel.displayName = 'StepperPanel';


interface StepperContentProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
}

const StepperContent = React.forwardRef<HTMLDivElement, StepperContentProps>(
  ({ value, className, children, ...props }, ref) => {
    const { value: current } = useStepperContext();
    if (value !== current) return null;
    return <div ref={ref} className={cn('', className)} {...props}>{children}</div>;
  }
);
StepperContent.displayName = 'StepperContent';


export {
  Stepper,
  StepperNav,
  StepperItem,
  StepperTrigger,
  StepperIndicator,
  StepperTitle,
  StepperDescription,
  StepperSeparator,
  StepperPanel,
  StepperContent,
};
