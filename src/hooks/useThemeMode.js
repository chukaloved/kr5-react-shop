// Доступ к выбранной теме

import { useContext } from 'react';
import { ThemeModeContext } from '../context/ThemeModeContext';

export function useThemeMode() {
  const context = useContext(ThemeModeContext);

  if (!context) {
    throw new Error('useThemeMode нужно использовать внутри AppThemeProvider.');
  }

  return context;
}
