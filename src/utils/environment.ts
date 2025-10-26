/**
 * Environment detection utilities
 */

/**
 * Check if the application is running on Replit
 */
export const isReplit = (): boolean => {
  return typeof process !== 'undefined' && 
    (process.env.REPLIT_ENVIRONMENT === 'true' || 
     process.env.REPL_ID !== undefined || 
     process.env.REPL_OWNER !== undefined);
};

/**
 * Get the correct base URL for assets based on the environment
 */
export const getBaseUrl = (): string => {
  if (typeof window !== 'undefined') {
    // For client-side rendering
    if (import.meta.env.VITE_PUBLIC_URL) {
      return import.meta.env.VITE_PUBLIC_URL;
    }
    return window.location.origin;
  }
  
  // For server-side rendering or build scripts
  return process.env.VITE_PUBLIC_URL || '';
};

/**
 * Get environment-specific configuration
 */
export const getEnvironmentConfig = () => {
  const runningOnReplit = isReplit();
  
  return {
    isReplit: runningOnReplit,
    usePolling: runningOnReplit || process.env.CHOKIDAR_USEPOLLING === 'true',
    baseUrl: getBaseUrl(),
    isDevelopment: process.env.NODE_ENV !== 'production',
    isProduction: process.env.NODE_ENV === 'production'
  };
};
