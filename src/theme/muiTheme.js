// Тема Material UI в цветах DeviceHub

import { createTheme } from '@mui/material/styles';

const palettes = {
  light: {
    primary: { main: '#73482f', dark: '#40241a', contrastText: '#ffffff' },
    secondary: { main: '#ebe5df', contrastText: '#40241a' },
    success: { main: '#168a2f' },
    error: { main: '#b00020' },
    text: { primary: '#00010d', secondary: '#6b5f57' },
    background: { default: '#ffffff', paper: '#f4f1ee' }
  },
  dark: {
    primary: { main: '#d9b49b', dark: '#73482f', contrastText: '#1a1412' },
    secondary: { main: '#40241a', contrastText: '#f2ece7' },
    success: { main: '#6fd38a' },
    error: { main: '#ff8a8a' },
    text: { primary: '#f2ece7', secondary: '#b8aca3' },
    background: { default: '#1a1412', paper: '#231b18' }
  }
};

export function getMuiTheme(mode) {
  return createTheme({
    palette: {
      mode,
      ...palettes[mode]
    },
    shape: {
      borderRadius: 10
    },
    typography: {
      fontFamily: 'system-ui, -apple-system, "Segoe UI", Arial, sans-serif',
      button: {
        textTransform: 'none',
        fontWeight: 600
      }
    }
  });
}

export const muiTheme = getMuiTheme('light');
