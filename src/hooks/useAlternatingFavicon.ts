import { useEffect } from 'react';

export function useAlternatingFavicon() {
  useEffect(() => {
    // Function to set favicon
    const setFavicon = (iconPath: string) => {
      const existingFavicon = document.querySelector('link[rel="icon"]');
      if (existingFavicon) {
        existingFavicon.remove();
      }

      const favicon = document.createElement('link');
      favicon.rel = 'icon';
      favicon.type = 'image/svg+xml';
      favicon.href = iconPath;
      
      document.head.appendChild(favicon);
    };

    const faviconPaths = ['/favicon1.svg', '/favicon2.svg', '/favicon3.svg'];
    let currentFaviconIndex = 0;

    const interval = setInterval(() => {
      const iconPath = faviconPaths[currentFaviconIndex];
      setFavicon(iconPath);
      
      // Cycle to next favicon, wrapping around to start
      currentFaviconIndex = (currentFaviconIndex + 1) % faviconPaths.length;
    }, 1000);

    // Cleanup function
    return () => {
      clearInterval(interval);
      // Reset to first favicon
      setFavicon('/favicon1.svg');
    };
  }, []); // Empty dependency array means this runs once on mount
}
