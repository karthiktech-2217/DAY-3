import React from 'react';
import ReactDOM from 'react-dom/client';
import { LabsShell } from './labs/LabsShell';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <LabsShell />
  </React.StrictMode>
);
