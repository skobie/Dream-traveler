"use client";

import { useEffect } from "react";

export function ServiceWorkerRegistration() {
    useEffect(() => {
        if ('serviceWorker' in navigator) {
            // Register service worker
            navigator.serviceWorker
                .register('/sw.js')
                .then((registration) => {
                    console.log('[App] Service Worker registered:', registration.scope);

                    // Check for updates periodically
                    setInterval(() => {
                        registration.update();
                    }, 60000); // Check every minute
                })
                .catch((error) => {
                    console.error('[App] Service Worker registration failed:', error);
                });

            // Listen for updates
            navigator.serviceWorker.addEventListener('controllerchange', () => {
                console.log('[App] Service Worker updated, reloading...');
                window.location.reload();
            });
        } else {
            console.warn('[App] Service Workers not supported in this browser');
        }
    }, []);

    return null; // This component doesn't render anything
}
