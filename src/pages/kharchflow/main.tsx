import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import KharchFlowPage from './KharchFlowPage';
import '../../index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <KharchFlowPage />
  </StrictMode>
);
