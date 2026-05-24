import React from 'react';
import { theme } from '../theme';
import type { AlertProps } from '../types';

const alertStyles = {
  info: { background: 'rgba(59, 130, 246, 0.1)', border: theme.colors.primary, color: theme.colors.primary },
  success: { background: 'rgba(34, 197, 94, 0.1)', border: theme.colors.success, color: theme.colors.success },
  warning: { background: 'rgba(245, 158, 11, 0.1)', border: theme.colors.warning, color: theme.colors.warning },
  error: { background: 'rgba(239, 68, 68, 0.1)', border: theme.colors.danger, color: theme.colors.danger },
};

export function Alert({ variant = 'info', title, children, className, style, ...props }: AlertProps) {
  const styles = alertStyles[variant];
  return (
    <div
      className={className}
      style={{
        background: styles.background,
        borderLeft: `3px solid ${styles.border}`,
        borderRadius: theme.radii.sm,
        padding: theme.spacing.md,
        color: styles.color,
        ...style,
      }}
      {...props}
    >
      {title && <strong style={{ display: 'block', marginBottom: theme.spacing.xs, fontWeight: 600 }}>{title}</strong>}
      <div style={{ fontSize: theme.fontSizes.sm }}>{children}</div>
    </div>
  );
}
