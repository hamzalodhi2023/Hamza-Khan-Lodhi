import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import ExperiencePage from './ExperiencePage';
import '../../index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ExperiencePage />
  </StrictMode>
);
