import React from 'react';
import { theme } from '../theme';
import type { CardProps } from '../types';

export function Card({ children, title, header, footer, className, style, ...props }: CardProps) {
  return (
    <div
      className={className}
      style={{
        background: theme.colors.bgElevated,
        border: `1px solid ${theme.colors.border}`,
        borderRadius: theme.radii.md,
        overflow: 'hidden',
        ...style,
      }}
      {...props}
    >
      {(title || header) && (
        <div style={{ padding: theme.spacing.md, borderBottom: `1px solid ${theme.colors.border}` }}>
          {title && <h3 style={{ margin: 0, fontSize: theme.fontSizes.lg, color: theme.colors.text, fontWeight: 600 }}>{title}</h3>}
          {header}
        </div>
      )}
      <div style={{ padding: theme.spacing.md }}>{children}</div>
      {footer && (
        <div style={{ padding: theme.spacing.md, borderTop: `1px solid ${theme.colors.border}`, background: theme.colors.bg }}>
          {footer}
        </div>
      )}
    </div>
  );
}
