import React from 'react';
import { theme } from '../theme';
import type { TextareaProps } from '../types';

export function Textarea({ label, error, style, className, ...props }: TextareaProps) {
  return (
    <div className={className} style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', ...style }}>
      {label && (
        <label style={{ fontSize: theme.fontSizes.sm, color: theme.colors.textMuted, fontWeight: 500 }}>
          {label}
        </label>
      )}
      <textarea
        style={{
          background: theme.colors.bg,
          border: `1px solid ${error ? theme.colors.danger : theme.colors.border}`,
          borderRadius: theme.radii.sm,
          padding: '0.5rem 0.75rem',
          color: theme.colors.text,
          fontSize: theme.fontSizes.md,
          outline: 'none',
          resize: 'vertical',
          fontFamily: 'inherit',
        }}
        {...props}
      />
      {error && <span style={{ fontSize: theme.fontSizes.xs, color: theme.colors.danger }}>{error}</span>}
    </div>
  );
}
