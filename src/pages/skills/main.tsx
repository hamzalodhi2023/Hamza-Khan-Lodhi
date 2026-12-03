import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import SkillsPage from './SkillsPage';
import '../../index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SkillsPage />
  </StrictMode>
);
