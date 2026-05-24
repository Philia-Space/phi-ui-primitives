import React, { useState } from 'react';
import { theme } from '../theme';
import type { TabsProps } from '../types';

export function Tabs({ tabs, defaultTab, className, style }: TabsProps) {
  const [active, setActive] = useState(defaultTab || tabs[0]?.id);
  const activeTab = tabs.find((t) => t.id === active);

  return (
    <div className={className} style={{ ...style }}>
      <div style={{ display: 'flex', borderBottom: `1px solid ${theme.colors.border}`, gap: theme.spacing.xs }}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            style={{
              padding: `${theme.spacing.sm} ${theme.spacing.md}`,
              background: 'none',
              border: 'none',
              borderBottom: `2px solid ${active === tab.id ? theme.colors.primary : 'transparent'}`,
              color: active === tab.id ? theme.colors.text : theme.colors.textMuted,
              fontSize: theme.fontSizes.sm,
              fontWeight: active === tab.id ? 600 : 400,
              cursor: 'pointer',
              transition: 'color 0.15s, border-color 0.15s',
              marginBottom: '-1px',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div style={{ paddingTop: theme.spacing.md }}>{activeTab?.content}</div>
    </div>
  );
}
