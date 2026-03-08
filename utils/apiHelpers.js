import axios from 'axios';

export const extractErrorMessage = (error, fallback = 'Something went wrong') => {
  if (!error) return fallback;

  if (error.message && !error.originalError) {
    return error.message;
  }

  if (axios.isAxiosError(error)) {
    const res = error.response;
    if (res?.data?.message) return res.data.message;
    if (res?.data?.error) return res.data.error;
    if (error.message) return error.message;
    return fallback;
  }

  if (error?.response?.data?.message) return error.response.data.message;
  if (error?.response?.data?.error) return error.response.data.error;
  if (typeof error === 'string') return error;

  return error.message || fallback;
};

export const toApiError = (error, fallback = 'Request failed') => {
  if (!error) {
    return { message: fallback, status: 0, original: null };
  }
  const message = extractErrorMessage(error, fallback);
  const status = error?.status || error?.response?.status || 0;
  return { message, status, original: error };
};

export const safeRequest = async (promise) => {
  try {
    const res = await promise;
    if (res && res.data !== undefined) return { data: res.data, error: null };
    return { data: res, error: null };
  } catch (err) {
    return { data: null, error: toApiError(err) };
  }
};

export const unwrap = (response) => {
  if (!response) return null;
  if (response.data !== undefined) return response.data;
  return response;
};

export default {
  extractErrorMessage,
  toApiError,
  safeRequest,
  unwrap,
}; 