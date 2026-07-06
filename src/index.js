import React from 'react';
import { hydrateRoot, createRoot } from 'react-dom/client';
import App from './app/App';
import './index.css';

const removeStaticFallback = () => {
    const fallback = document.getElementById('static-fallback');
    if (fallback) {
        fallback.remove();
    }
};

const waitForMainContent = (attempt = 0) => {
    const mainContent = document.getElementById('main-content');
    const wordCount = (mainContent?.innerText || '')
        .split(/\s+/)
        .filter((word) => word.length > 0).length;

    if (wordCount >= 100 || attempt >= 30) {
        removeStaticFallback();
        return;
    }

    window.setTimeout(() => waitForMainContent(attempt + 1), 100);
};

const container = document.getElementById('root');
const app = <App />;

if (container.hasChildNodes()) {
    hydrateRoot(container, app);
} else {
    createRoot(container).render(app);
}

waitForMainContent();
