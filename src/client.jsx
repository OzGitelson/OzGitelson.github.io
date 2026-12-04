import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/geist';
import '@fontsource/instrument-serif/latin-400-italic.css';
import './style.css';
import App, { pageFor } from './App.jsx';

const container = document.getElementById('root');
const app = <App page={pageFor(window.location.pathname)} />;

if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
