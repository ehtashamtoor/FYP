import React from 'react';
import axios from 'axios';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

// In production the API lives on a separate Vercel deployment; locally this is
// unset and requests go through the CRA dev proxy (see "proxy" in package.json).
axios.defaults.baseURL = process.env.REACT_APP_API_URL;


const container = document.getElementById('root');
const root = createRoot(container);
root.render(
  // <React.StrictMode>
    <App />
  // </React.StrictMode>
);

