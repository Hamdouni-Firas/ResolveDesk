import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        primary: {
            main: '#2563EB',
        },
        secondary: {
            main: '#64748B',
        },
        background: {
            default: '#F8FAFC',
            paper: '#FFFFFF',
          },
        text: {
            primary: '#0F172A',
            secondary: '#64748B'
        },
            success: {
            main: '#16A34A',
        },
        warning: {
            main: '#D97706',
        }, 
        error: {
            main: '#DC2626',
        }
    },
});
export default theme;