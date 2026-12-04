import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import { getAccessToken } from './lib/api';
import './index.css';

const rootElement = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

if (rootElement.hasChildNodes() && !getAccessToken()) {
  hydrateRoot(rootElement, app);
} else {
  if (rootElement.hasChildNodes()) {
    rootElement.replaceChildren();
  }
  createRoot(rootElement).render(app);
}
