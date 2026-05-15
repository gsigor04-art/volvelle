import React from 'react';

export function SectionFrame({ 
  id, 
  leftMarginContent, 
  rightMarginContent, 
  children,
  className = ""
}: { 
  id: string; 
  leftMarginContent?: React.ReactNode; 
  rightMarginContent?: React.ReactNode; 
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section 
      data-section={id} 
      className={`lg:grid lg:grid-cols-[220px_minmax(0,640px)_220px] lg:gap-x-12 lg:max-w-[1200px] lg:mx-auto lg:px-12 ${className}`}
    >
      <aside className="hidden lg:block relative">
        {leftMarginContent}
      </aside>
      <div>
        {children}
      </div>
      <aside className="hidden lg:block relative">
        {rightMarginContent}
      </aside>
    </section>
  );
}
