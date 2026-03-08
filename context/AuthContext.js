import React, {
  createContext,
  useState,
  useEffect,
  useMemo,
  useCallback,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

import { STORAGE_KEYS, FEATURES } from '../constants/config';
import { authService } from '../services';

export const AuthContext = createContext({
  user: null,
  token: null,
  initializing: true,
  loading: false,
  isAuthenticated: false,
  onboardingCompleted: false,
  login: async () => ({ success: false }),
  appleLogin: async () => ({ success: false }),
  logout: async () => {},
  updateUser: async () => {},
  completeOnboarding: async () => {},
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [initializing, setInitializing] = useState(true);
  const [loading, setLoading] = useState(false);
  const [onboardingCompleted, setOnboardingCompleted] = useState(false);

  /**
   * Bootstrap auth state from AsyncStorage on mount
   * - Restores onboardingCompleted, token, user
   */
  useEffect(() => {
    const bootstrapAuth = async () => {
      try {
        const [storedToken, storedUser, storedOnboarding] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEYS.AUTH_TOKEN),
          AsyncStorage.getItem(STORAGE_KEYS.USER_DATA),
          AsyncStorage.getItem(STORAGE_KEYS.ONBOARDING_COMPLETED),
        ]);

        // Onboarding flag
        if (storedOnboarding === 'true') {
          setOnboardingCompleted(true);
        } else {
          setOnboardingCompleted(false);
        }

        // Token
        if (storedToken) {
          setToken(storedToken);
          axios.defaults.headers.common.Authorization = `Bearer ${storedToken}`;
        } else {
          setToken(null);
          delete axios.defaults.headers.common.Authorization;
        }

        // User
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        } else {
          setUser(null);
        }
      } catch (error) {
        console.warn('Auth bootstrap error:', error?.message || error);
        setToken(null);
        setUser(null);
        setOnboardingCompleted(false);
        delete axios.defaults.headers.common.Authorization;
      } finally {
        setInitializing(false);
      }
    };

    bootstrapAuth();
  }, []);

  /**
   * Mark onboarding as completed (only once)
   */
  const completeOnboarding = useCallback(async () => {
    setOnboardingCompleted(true);
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.ONBOARDING_COMPLETED, 'true');
    } catch (error) {
      console.warn('Onboarding persist error:', error?.message || error);
    }
  }, []);

  /**
   * Update stored user profile
   */
  const updateUser = useCallback(
    async (updates) => {
      const updatedUser = { ...(user || {}), ...(updates || {}) };
      setUser(updatedUser);
      try {
        await AsyncStorage.setItem(
          STORAGE_KEYS.USER_DATA,
          JSON.stringify(updatedUser)
        );
      } catch (error) {
        console.warn('Update user persist error:', error?.message || error);
      }
    },
    [user]
  );

  /**
   * Helper: apply login / Apple-login result into context + AsyncStorage
   */
  const applyAuthResult = useCallback((result) => {
    if (!result || !result.success) return result;

    const nextToken = result.token;
    const nextUser = result.user;

    // Token handling
    if (nextToken) {
      setToken(nextToken);
      axios.defaults.headers.common.Authorization = `Bearer ${nextToken}`;
      AsyncStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, nextToken).catch(() => {});
    } else {
      // No token → clear
      setToken(null);
      delete axios.defaults.headers.common.Authorization;
      AsyncStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN).catch(() => {});
    }

    // User handling
    if (nextUser) {
      setUser(nextUser);
      AsyncStorage.setItem(
        STORAGE_KEYS.USER_DATA,
        JSON.stringify(nextUser)
      ).catch(() => {});
    } else {
      setUser(null);
      AsyncStorage.removeItem(STORAGE_KEYS.USER_DATA).catch(() => {});
    }

    return result;
  }, []);

  /**
   * Email/password login
   */
  const login = useCallback(
    async ({ email, password, token: providedToken, user: providedUser } = {}) => {
      setLoading(true);
      try {
        // If LoginScreen ne already authService.login call karke
        // token+user de diye ho (rare case), to yahan se apply kar sakte hain
        if (providedToken && providedUser) {
          const result = {
            success: true,
            token: providedToken,
            user: providedUser,
          };
          return applyAuthResult(result);
        }

        if (!email || !password) {
          return { success: false, error: 'Email and password are required' };
        }

        const result = await authService.login(email, password);
        return applyAuthResult(result);
      } catch (error) {
        console.warn('Login error:', error?.message || error);
        return {
          success: false,
          error: error?.message || 'Login failed',
        };
      } finally {
        setLoading(false);
      }
    },
    [applyAuthResult]
  );

  /**
   * Apple login wrapper -> backend verifies identityToken
   */
  const appleLogin = useCallback(
    async ({ identityToken, name, email } = {}) => {
      if (!FEATURES.APPLE_SIGN_IN) {
        return { success: false, error: 'Apple Sign In is disabled' };
      }

      setLoading(true);
      try {
        const result = await authService.appleLogin({
          identityToken,
          name,
          email,
        });

        return applyAuthResult(result);
      } catch (error) {
        console.warn('Apple login error:', error?.message || error);
        return {
          success: false,
          error: error?.message || 'Apple Sign In failed',
        };
      } finally {
        setLoading(false);
      }
    },
    [applyAuthResult]
  );

  /**
   * Logout: clear state + storage
   */
  const logout = useCallback(async () => {
    setLoading(true);
    try {
      await authService.logout();
    } catch (error) {
      console.warn('Logout error:', error?.message || error);
    } finally {
      setUser(null);
      setToken(null);
      delete axios.defaults.headers.common.Authorization;

      AsyncStorage.multiRemove([
        STORAGE_KEYS.AUTH_TOKEN,
        STORAGE_KEYS.REFRESH_TOKEN,
        STORAGE_KEYS.USER_DATA,
      ]).catch(() => {});

      setLoading(false);
    }
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      initializing,
      loading,
      isAuthenticated: !!token, // auto-login based on stored token
      onboardingCompleted,
      completeOnboarding,
      login,
      appleLogin,
      logout,
      updateUser,
    }),
    [
      user,
      token,
      initializing,
      loading,
      onboardingCompleted,
      completeOnboarding,
      login,
      appleLogin,
      logout,
      updateUser,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}; 