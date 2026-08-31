import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { MotionReadyProvider } from './lib/MotionReady';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotionReadyProvider>
      <App />
    </MotionReadyProvider>
  </StrictMode>,
);
