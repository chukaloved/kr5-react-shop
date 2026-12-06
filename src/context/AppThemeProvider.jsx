// Светлая и тёмная тема Material UI

import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { getMuiTheme } from '../theme/muiTheme';
import { ThemeModeContext } from './ThemeModeContext';

function AppThemeProvider({ children }) {
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)', { noSsr: true });
  const [savedMode, setSavedMode] = useLocalStorage('devicehub-theme', null);

  const mode = savedMode === 'light' || savedMode === 'dark' ? savedMode : prefersDark ? 'dark' : 'light';
  const theme = useMemo(() => getMuiTheme(mode), [mode]);

  const value = {
    mode,
    toggleMode: () => setSavedMode(mode === 'dark' ? 'light' : 'dark')
  };

  return (
    <ThemeModeContext.Provider value={value}>
      <ThemeProvider theme={theme}>
        <CssBaseline enableColorScheme />
        {children}
      </ThemeProvider>
    </ThemeModeContext.Provider>
  );
}

export default AppThemeProvider;
