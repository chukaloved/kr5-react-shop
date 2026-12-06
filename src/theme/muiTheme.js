// Тема Material UI в цветах DeviceHub

import { createTheme } from '@mui/material/styles';

export const muiTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#73482f',
      dark: '#40241a',
      contrastText: '#ffffff'
    },
    secondary: {
      main: '#a69b92'
    },
    success: {
      main: '#168a2f'
    },
    error: {
      main: '#b00020'
    },
    text: {
      primary: '#00010d',
      secondary: '#6b5f57'
    },
    background: {
      default: '#ffffff',
      paper: '#f4f1ee'
    }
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
