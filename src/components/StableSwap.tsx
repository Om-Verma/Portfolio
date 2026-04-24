'use client';

import { type ReactNode } from 'react';
import { useTheme } from '@/context/ThemeContext';

/**
 * Renders both `minimal` and `bold` children in the same grid cell.
 * The cell height equals the taller child — only one is visible at a time.
 * This prevents layout shift when text content changes.
 */
export default function StableSwap({
  minimal,
  bold,
}: {
  minimal: ReactNode;
  bold: ReactNode;
}) {
  const { isGenZ } = useTheme();

  return (
    <div className="grid">
      <div
        className="col-start-1 row-start-1"
        style={{ visibility: isGenZ ? 'hidden' : 'visible' }}
        aria-hidden={isGenZ}
      >
        {minimal}
      </div>
      <div
        className="col-start-1 row-start-1"
        style={{ visibility: isGenZ ? 'visible' : 'hidden' }}
        aria-hidden={!isGenZ}
      >
        {bold}
      </div>
    </div>
  );
}
