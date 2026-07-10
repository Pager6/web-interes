import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#050713',
      paper: 'rgba(15, 23, 48, 0.92)'
    },
    primary: {
      main: '#78c5ff',
      contrastText: '#ffffff'
    },
    secondary: {
      main: '#8dc1ff',
      contrastText: '#ffffff'
    },
    text: {
      primary: '#eef0ff',
      secondary: '#b8c7ff'
    }
  },
  typography: {
    fontFamily: ['Inter', 'system-ui', 'sans-serif'].join(','),
    button: {
      textTransform: 'none'
    }
  },
  shape: {
    borderRadius: 28
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none'
        }
      }
    }
  }
})

export default theme
