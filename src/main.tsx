import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from './App';
import './styles/globals.css';
import { themeConfig } from './config/theme.config';

document.documentElement.style.setProperty('--primary', themeConfig.primary);
document.documentElement.style.setProperty('--secondary', themeConfig.secondary);
document.documentElement.style.setProperty('--accent', themeConfig.accent);
document.documentElement.style.setProperty('--background', themeConfig.background);
document.documentElement.style.setProperty('--surface', themeConfig.surface);
document.documentElement.style.setProperty('--text', themeConfig.text);
document.documentElement.style.setProperty('--muted', themeConfig.mutedText);
document.documentElement.style.setProperty('--border', themeConfig.border);
document.documentElement.style.setProperty('--radius', themeConfig.radius);
document.documentElement.style.setProperty('--button-radius', themeConfig.buttonRadius);
document.documentElement.style.setProperty('--container', themeConfig.containerWidth);
document.documentElement.style.setProperty('--heading-font', themeConfig.headingFont);
document.documentElement.style.setProperty('--body-font', themeConfig.bodyFont);

ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><HelmetProvider><BrowserRouter><App /></BrowserRouter></HelmetProvider></React.StrictMode>);
