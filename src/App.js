import logo from './logo.svg';
import './App.css';
import { SnackbarProvider } from './context/ContextSnakbar';
import { createTheme, ThemeProvider } from '@mui/material';
import TodosList from './TodosList';
function App() {
  const theme = createTheme({
    typography: {
      fontFamily: 'a',
    },
    palette: {
      primary: {
        main: "#4f4cf4",
      },
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <SnackbarProvider>
        <div
          className="App"
          style={{
            direction: "rtl",
            backgroundColor: '#282c34',
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white'
          }}
        >
          <TodosList />
        </div>
      </SnackbarProvider>
    </ThemeProvider>
  );
}

export default App;