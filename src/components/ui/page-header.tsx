
import React from 'react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export function PageHeader({ title, subtitle, className = '' }: PageHeaderProps) {
  return (
    <div className={`container py-12 ${className}`}>
      <h1 className="text-4xl font-bold">{title}</h1>
      {subtitle && <p className="text-xl mt-2 text-muted-foreground">{subtitle}</p>}
    </div>
  );
}
