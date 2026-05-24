import React from 'react';
import { theme } from '../theme';
import type { BadgeProps } from '../types';

export function Badge({ label, color = theme.colors.primary, className, onClick }: BadgeProps) {
  return (
    <span
      className={className}
      onClick={onClick}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '0.125rem 0.5rem',
        borderRadius: theme.radii.sm,
        fontSize: theme.fontSizes.xs,
        fontWeight: 500,
        color: '#fff',
        background: color,
        cursor: onClick ? 'pointer' : 'default',
      }}
    >
      {label}
    </span>
  );
}
