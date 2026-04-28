import {StrictMode, Suspense} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Suspense fallback={
      <div className="min-h-screen bg-[#F9F8F6] text-[#1A1A1A] flex items-center justify-center font-sans">
        <p className="inter-font uppercase tracking-widest text-[10px] opacity-50 font-bold">
          Synchronizing Data...
        </p>
      </div>
    }>
      <App />
    </Suspense>
  </StrictMode>,
);
