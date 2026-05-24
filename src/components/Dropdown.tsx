import React, { useState, useRef, useEffect } from 'react';
import { theme } from '../theme';
import type { DropdownProps } from '../types';

export function Dropdown({ trigger, items, className, style }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={ref} className={className} style={{ position: 'relative', display: 'inline-block', ...style }}>
      <div onClick={() => setOpen(!open)} style={{ cursor: 'pointer' }}>
        {trigger}
      </div>
      {open && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            right: 0,
            marginTop: theme.spacing.xs,
            background: theme.colors.bgElevated,
            border: `1px solid ${theme.colors.border}`,
            borderRadius: theme.radii.md,
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
            minWidth: '160px',
            zIndex: 1000,
            overflow: 'hidden',
          }}
        >
          {items.map((item, index) => (
            <button
              key={index}
              onClick={() => {
                item.onClick();
                setOpen(false);
              }}
              style={{
                display: 'block',
                width: '100%',
                padding: `${theme.spacing.sm} ${theme.spacing.md}`,
                textAlign: 'left',
                background: 'none',
                border: 'none',
                color: item.danger ? theme.colors.danger : theme.colors.text,
                fontSize: theme.fontSizes.sm,
                cursor: 'pointer',
                transition: 'background 0.15s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = theme.colors.bgHover)}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
