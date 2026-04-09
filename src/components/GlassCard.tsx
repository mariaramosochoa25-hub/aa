import React, { useState, useCallback } from 'react';
import { cn } from '@/lib/utils';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  shimmer?: boolean;
  jello?: boolean;
}

const GlassCard = ({ children, className, shimmer = true, jello = true, onClick, ...props }: GlassCardProps) => {
  const [isJello, setIsJello] = useState(false);

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (jello) {
        setIsJello(true);
        setTimeout(() => setIsJello(false), 900);
      }
      onClick?.(e);
    },
    [jello, onClick]
  );

  return (
    <div
      className={cn(
        'glass glass-hover transition-all duration-300',
        shimmer && 'shimmer',
        isJello && 'jello-horizontal',
        className
      )}
      onClick={handleClick}
      {...props}
    >
      {children}
    </div>
  );
};

export default GlassCard;
