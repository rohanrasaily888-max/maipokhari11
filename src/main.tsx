import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Register offline Service Worker on supported HTTPS/localhost origins
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {
      // Service worker registration skipped if blocked by origin/iframe context
    });
  });
}

createRoot(document.getElementById('root')!).render(<App />);
