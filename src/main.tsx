/**
 * main.tsx — Application entry point.
 *
 * Imports:
 * 1. React Flow's base stylesheet (required for handles, edges, etc.).
 * 2. Our global design-token stylesheet.
 * 3. The root `<App />` component (which includes its own provider).
 */

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

/* React Flow's base styles — MUST be imported before our overrides. */
import 'reactflow/dist/style.css';

/* Project-wide design tokens, resets, and component styles. */
import './styles/globals.css';

import App from './App';

/* ────────────────────────────────────────────────────────── */

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
