import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_CONFIG, STORAGE_KEYS } from '../constants/config';

// Create axios instance with config
const api = axios.create({
  baseURL: API_CONFIG.BASE_URL, // https://crashoutbets.com/api
  timeout: API_CONFIG.TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Request interceptor - Add auth token to requests
api.interceptors.request.use(
  async (config) => {
    try {
      // Get token from storage
      const token = await AsyncStorage.getItem(
        STORAGE_KEYS.AUTH_TOKEN
      );

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      // Log request in dev mode
      if (__DEV__) {
        console.log(
          `[API] ${config.method?.toUpperCase()} ${config.url}`,
          {
            params: config.params,
            data: config.data,
          }
        );
      }

      return config;
    } catch (error) {
      console.error(
        '[API] Request interceptor error:',
        error
      );
      return config;
    }
  },
  (error) => {
    console.error('[API] Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor - Handle errors globally
api.interceptors.response.use(
  (response) => {
    // Log response in dev mode
    if (__DEV__) {
      console.log(
        `[API] Response from ${response.config.url}:`,
        response.data
      );
    }

    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    // Log error details
    if (__DEV__) {
      console.error('[API] Response error:', {
        url: error.config?.url,
        status: error.response?.status,
        data: error.response?.data,
        message: error.message,
      });
    }

    // Handle 401 Unauthorized (optional refresh-flow)
    if (
      error.response?.status === 401 &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      try {
        // Try to refresh token
        const refreshToken =
          await AsyncStorage.getItem(
            STORAGE_KEYS.REFRESH_TOKEN
          );

        if (refreshToken) {
          const response = await axios.post(
            `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.REFRESH_TOKEN}`,
            { refreshToken }
          );

          const { token } = response.data;

          // Save new token
          await AsyncStorage.setItem(
            STORAGE_KEYS.AUTH_TOKEN,
            token
          );

          // Retry original request with new token
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return api(originalRequest);
        }
      } catch (refreshError) {
        console.error(
          '[API] Token refresh failed:',
          refreshError
        );

        // Clear auth data
        await AsyncStorage.multiRemove([
          STORAGE_KEYS.AUTH_TOKEN,
          STORAGE_KEYS.REFRESH_TOKEN,
          STORAGE_KEYS.USER_DATA,
        ]);
      }
    }

    // Handle network errors (no response)
    if (!error.response) {
      error.message =
        'Network error. Please check your connection.';
    }

    // Format error response
    const formattedError = {
      status: error.response?.status,
      message:
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message,
      data: error.response?.data,
      originalError: error,
    };

    return Promise.reject(formattedError);
  }
);

// Helper functions for common requests
export const apiHelpers = {
  get: (url, params = {}, config = {}) =>
    api.get(url, { params, ...config }),

  post: (url, data = {}, config = {}) =>
    api.post(url, data, config),

  put: (url, data = {}, config = {}) =>
    api.put(url, data, config),

  delete: (url, config = {}) =>
    api.delete(url, config),

  patch: (url, data = {}, config = {}) =>
    api.patch(url, data, config),

  setAuthToken: (token) => {
    if (token) {
      api.defaults.headers.common.Authorization = `Bearer ${token}`;
    } else {
      delete api.defaults.headers.common
        .Authorization;
    }
  },

  removeAuthToken: () => {
    delete api.defaults.headers.common.Authorization;
  },
};

export default api; 