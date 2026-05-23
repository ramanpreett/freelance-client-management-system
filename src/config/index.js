// Configuration utility for different environments
const config = {
  development: {
    API_URL: 'http://localhost:5000',
    ENV: 'development'
  },
  production: {
    API_URL: 'https://freelance-client-management-system.onrender.com',
    ENV: 'production'
  }
};

// Auto-detect environment
const getEnvironment = () => {
  // Check if we're in development mode
  if (process.env.NODE_ENV === 'development') {
    return 'development';
  }
  
  // Check if localhost is accessible (for local development)
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    return 'development';
  }
  
  // Default to production
  return 'production';
};

const currentEnv = getEnvironment();
const currentConfig = config[currentEnv];

// Use environment variable if available, otherwise use auto-detected config
export const API_URL = process.env.REACT_APP_API_URL || currentConfig.API_URL;
export const ENV = process.env.REACT_APP_ENV || currentConfig.ENV;

// Debug logging
console.log('Environment:', ENV);
console.log('API URL:', API_URL);

export default {
  API_URL,
  ENV
};