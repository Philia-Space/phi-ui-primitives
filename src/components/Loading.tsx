import React from 'react';
import { theme } from '../theme';
import type { LoadingProps } from '../types';

export function Loading({ size = 24, className, style }: LoadingProps) {
  return (
    <div className={className} style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', ...style }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        style={{ animation: 'spin 1s linear infinite' }}
      >
        <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
        <circle
          cx="12"
          cy="12"
          r="10"
          stroke={theme.colors.primary}
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          strokeDasharray="60"
          strokeDashoffset="20"
        />
      </svg>
    </div>
  );
}
