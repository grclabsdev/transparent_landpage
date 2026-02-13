'use client';

import { Moon, Sun } from 'lucide-react';

import { Switch } from '@/components/ui/switch';
import { useTheme } from 'next-themes';

export default function ThemeSwitcher() {
  const { setTheme, theme } = useTheme();

  return (
    <div className='flex items-center space-x-3'>
      <Sun className='size-4' />
      <Switch
        checked={theme === 'dark'}
        onCheckedChange={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        aria-label='Toggle theme'
      />
      <Moon className='size-4' />
    </div>
  );
}
