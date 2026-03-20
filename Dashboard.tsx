import * as React from 'react';
import { cn } from '@/src/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  footer?: React.ReactNode;
  noPadding?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className, title, subtitle, footer, noPadding, ...props }) => {
  return (
    <div className={cn('bg-white border border-border rounded-xl shadow-sm overflow-hidden', className)} {...props}>
      {(title || subtitle) && (
        <div className="px-6 py-4 border-bottom border-border">
          {title && <h3 className="text-lg font-semibold text-primary">{title}</h3>}
          {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
        </div>
      )}
      <div className={cn(noPadding ? '' : 'p-6')}>
        {children}
      </div>
      {footer && (
        <div className="px-6 py-4 bg-slate-50 border-t border-border">
          {footer}
        </div>
      )}
    </div>
  );
}
