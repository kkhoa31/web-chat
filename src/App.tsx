import { RouterProvider } from 'react-router-dom';
import { router } from './router';
import { ThemeProvider } from './lib/contexts/ThemeContext';
import { LanguageProvider } from './lib/contexts/LanguageContext';
import { Toaster } from './components/ui/sonner';
import './styles/globals.css';

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <RouterProvider router={router} />
        <Toaster />
      </LanguageProvider>
    </ThemeProvider>
  );
}