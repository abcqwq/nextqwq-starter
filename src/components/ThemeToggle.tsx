'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui';

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = resolvedTheme === 'dark';

  return (
    <Button
      variant="secondary"
      size="sm"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      style={{ minWidth: '5.25rem' }}
      aria-label={
        mounted
          ? `Switch to ${isDark ? 'light' : 'dark'} theme`
          : 'Toggle theme'
      }
    >
      {mounted ? (
        isDark ? (
          <Sun size={15} />
        ) : (
          <Moon size={15} />
        )
      ) : (
        <Moon size={15} />
      )}
      <span>{mounted ? (isDark ? 'Light' : 'Dark') : 'Theme'}</span>
    </Button>
  );
}
