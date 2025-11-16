import '../css/app.css';
import './bootstrap';
import React, { Suspense, lazy, useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

// Utility to dynamically load pages
const pages = import.meta.glob('./Pages/**/*.jsx');

function resolvePageComponent(name) {
    const importPage = pages[`./Pages/${name}.jsx`];
    if (!importPage) {
        throw new Error(`Page ${name} not found`);
    }
    return lazy(importPage);
}

function App() {
    const [currentPage, setCurrentPage] = useState('Home'); // default page
    const [PageComponent, setPageComponent] = useState(() => resolvePageComponent(currentPage));

    // Update page when currentPage changes
    useEffect(() => {
        setPageComponent(resolvePageComponent(currentPage));
        document.title = `${currentPage} - ${appName}`;
    }, [currentPage]);

    return (
        <div>
            {/* Example simple navigation */}
            <nav className="p-4 bg-gray-100 flex space-x-4">
                {['Home', 'About', 'Contact'].map((page) => (
                    <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                    >
                        {page}
                    </button>
                ))}
            </nav>

            {/* Page content */}
            <div className="p-6">
                <Suspense fallback={<div>Loading...</div>}>
                    <PageComponent />
                </Suspense>
            </div>
        </div>
    );
}

const root = createRoot(document.getElementById('app'));
root.render(<App />);
