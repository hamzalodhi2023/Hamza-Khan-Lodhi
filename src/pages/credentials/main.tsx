import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import CredentialsPage from './CredentialsPage';
import '../../index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CredentialsPage />
  </StrictMode>
);
