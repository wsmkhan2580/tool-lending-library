import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://tool-lending-library-bdrl.onrender.com';
const MOCK_AUTH_TOKEN = import.meta.env.VITE_MOCK_AUTH_TOKEN || '';

/**
 * Shared Axios instance for all API calls. Automatically attaches the
 * mock bearer token so protected routes (create, update, delete) succeed.
 * A 15 second timeout guards against hanging requests on network failure
 * (kept generous since free-tier hosts like Render can cold-start slowly).
 */
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${MOCK_AUTH_TOKEN}`,
  },
});

/**
 * Normalizes every Axios error into one consistent shape:
 *   { status, message, errors, variant }
 * so the UI layer never has to branch on raw Axios internals. `variant`
 * tells components which visual treatment to use ("network" for
 * connectivity issues, "error" for everything else).
 */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Request was cancelled (e.g. component unmounted mid-flight).
    if (axios.isCancel(error)) {
      return Promise.reject({
        message: 'Request was cancelled.',
        variant: 'error',
        cancelled: true,
      });
    }

    // Timed out before the server responded.
    if (error.code === 'ECONNABORTED') {
      return Promise.reject({
        message: 'The request took too long to respond. Please check your connection and try again.',
        variant: 'network',
        isNetworkError: true,
      });
    }

    // No response received at all — offline, DNS failure, server down, or CORS block.
    if (!error.response) {
      return Promise.reject({
        message: 'Unable to reach the server. Please check your internet connection and try again.',
        variant: 'network',
        isNetworkError: true,
      });
    }

    const { status, data } = error.response;

    let message = data?.message || 'Something went wrong. Please try again.';
    if (status === 401 || status === 403) {
      message = data?.message || 'You are not authorized to perform this action.';
    } else if (status === 404) {
      message = data?.message || 'The requested item could not be found.';
    } else if (status >= 500) {
      message = 'The server ran into a problem on its end. Please try again shortly.';
    }

    return Promise.reject({
      status,
      message,
      errors: data?.errors || null,
      variant: status >= 500 ? 'network' : 'error',
    });
  }
);

export default api;
