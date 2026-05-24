import React from 'react';
import { theme } from '../theme';
import type { ButtonProps } from '../types';

const variantStyles = {
  primary: { background: theme.colors.primary, color: '#fff', border: 'none' },
  secondary: { background: theme.colors.bgHover, color: theme.colors.text, border: `1px solid ${theme.colors.border}` },
  danger: { background: theme.colors.danger, color: '#fff', border: 'none' },
  ghost: { background: 'transparent', color: theme.colors.textMuted, border: 'none' },
};

const sizeStyles = {
  sm: { padding: '0.25rem 0.5rem', fontSize: theme.fontSizes.sm },
  md: { padding: '0.5rem 1rem', fontSize: theme.fontSizes.md },
  lg: { padding: '0.75rem 1.5rem', fontSize: theme.fontSizes.lg },
};

export function Button({ variant = 'primary', size = 'md', children, style, className, ...props }: ButtonProps) {
  return (
    <button
      className={className}
      style={{
        ...variantStyles[variant],
        ...sizeStyles[size],
        borderRadius: theme.radii.sm,
        cursor: props.disabled ? 'not-allowed' : 'pointer',
        opacity: props.disabled ? 0.5 : 1,
        fontWeight: 500,
        transition: 'background 0.15s',
        ...style,
      }}
      {...props}
    >
      {children}
    </button>
  );
}
