import React from 'react';
import { theme } from '../theme';
import type { TableProps } from '../types';

export function Table<T>({ data, columns, className, style }: TableProps<T>) {
  return (
    <div
      className={className}
      style={{ overflowX: 'auto', border: `1px solid ${theme.colors.border}`, borderRadius: theme.radii.md, ...style }}
    >
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: theme.fontSizes.sm }}>
        <thead>
          <tr style={{ background: theme.colors.bgHover }}>
            {columns.map((col) => (
              <th
                key={String(col.key)}
                style={{
                  padding: theme.spacing.md,
                  textAlign: col.align || 'left',
                  color: theme.colors.textMuted,
                  fontWeight: 600,
                  borderBottom: `1px solid ${theme.colors.border}`,
                  whiteSpace: 'nowrap',
                }}
              >
                {col.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              style={{
                background: rowIndex % 2 === 0 ? theme.colors.bg : theme.colors.bgElevated,
                transition: 'background 0.15s',
              }}
            >
              {columns.map((col) => (
                <td
                  key={String(col.key)}
                  style={{
                    padding: theme.spacing.md,
                    textAlign: col.align || 'left',
                    color: theme.colors.text,
                    borderBottom: `1px solid ${theme.colors.border}`,
                  }}
                >
                  {col.render ? col.render(row) : String((row as Record<string, unknown>)[col.key as string])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
