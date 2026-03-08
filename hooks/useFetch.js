import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import config from '../constants/config';

const buildUrl = (url) => {
  if (!url) return '';
  // If full URL, return as-is
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  // Otherwise, prefix with base API URL
  return `${config.API.BASE_URL}${url}`;
};

const useFetch = (url, options = {}, deps = []) => {
  const [data, setData] = useState(options.initialData ?? null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(options.initialLoading ?? true);

  const fetchData = useCallback(
    async (overrideUrl, overrideOptions = {}) => {
      const finalUrl = buildUrl(overrideUrl || url);
      if (!finalUrl) return;

      setLoading(true);
      setError(null);

      try {
        const response = await axios({
          method: overrideOptions.method || options.method || 'GET',
          url: finalUrl,
          params: overrideOptions.params || options.params,
          data: overrideOptions.data || options.data,
          headers: overrideOptions.headers || options.headers,
          timeout: options.timeout || config.API.TIMEOUT,
        });

        const payload =
          overrideOptions.transform || options.transform
            ? (overrideOptions.transform || options.transform)(response.data)
            : response.data;

        setData(payload);
        return { data: payload, error: null };
      } catch (err) {
        const message =
          err?.response?.data?.message || err?.message || 'Request failed';
        setError(message);
        return { data: null, error: message };
      } finally {
        setLoading(false);
      }
    },
    [url, options]
  );

  // Auto-fetch on mount / deps change
  useEffect(() => {
    if (options.manual) return; // manual mode
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return {
    data,
    error,
    loading,
    refetch: fetchData,
    setData,
  };
};

export default useFetch; 