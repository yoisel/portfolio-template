import { ThemeOptions } from '@mui/material';

export const paeTheme: ThemeOptions = {
  palette: {
    mode: 'light',
    primary: {
      main: '#10b981', // Emerald green
    },
    secondary: {
      main: '#18181b', // Dark grey
      light: '#27272a', // Secondary dark grey
    },
    background: {
      default: '#fafafa', // Light grey
      paper: '#ffffff',
    },
    text: {
      primary: '#18181b', // Dark grey
      secondary: '#27272a', // Secondary dark grey
    },
    grey: {
      100: '#fafafa', // Light grey
      500: '#a1a1aa', // Medium grey
    }
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
      letterSpacing: '-0.01562em',
    },
    h2: {
      fontWeight: 600,
      letterSpacing: '-0.00833em',
    },
    h3: {
      fontWeight: 600,
      letterSpacing: '0em',
    },
    h4: {
      fontWeight: 600,
      letterSpacing: '0.00735em',
    },
    body1: {
      letterSpacing: '0.00938em',
    },
    body2: {
      letterSpacing: '0.01071em',
    },
    button: {
      fontWeight: 500,
      letterSpacing: '0.02857em',
      textTransform: 'uppercase',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
          fontWeight: 600,
          backgroundColor: '#064e3b', // Darker green for buttons
          color: '#ffffff',
          '&:hover': {
            backgroundColor: '#047857', // Slightly lighter on hover
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
  },
  shape: {
    borderRadius: 12,
  },
};
