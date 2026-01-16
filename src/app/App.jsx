import { RouterProvider } from 'react-router-dom';
import { ThemeProvider } from '../context/ThemeContext';
import { UIProvider } from '../context/UIContext';
import { AuthProvider } from '../context/AuthContext';
import { router } from './routes';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <UIProvider>
          <RouterProvider router={router} />
        </UIProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
