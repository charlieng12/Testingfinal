import api from './api';
import { API_CONFIG } from '../constants';

// DEV-ONLY DUMMY USERS  (just for development/demo)
const DEV_USERS = [
  {
    id: 'dev-1',
    name: 'Demo User 1',
    email: 'demo1@crashoutbets.com',
    password: 'demo1234',
    planType: 'monthly',
  },
  {
    id: 'dev-2',
    name: 'Demo User 2',
    email: 'demo2@crashoutbets.com',
    password: 'demo1234',
    planType: 'yearly',
  },
];

/**
 * Email/Password Login
 * POST /auth/login
 */
export const login = async (email, password) => {
  try {
    // DEV DUMMY LOGIN
    const devMatch = DEV_USERS.find(
      (u) =>
        u.email.toLowerCase() === String(email).toLowerCase() &&
        u.password === password
    );

    if (__DEV__ && devMatch) {
      console.log('[Auth] Using DEV dummy user for login:', devMatch.email);

      return {
        success: true,
        token: `dev-token-${devMatch.id}`,
        user: {
          id: devMatch.id,
          name: devMatch.name,
          email: devMatch.email,
          planType: devMatch.planType,
          isDevUser: true,
        },
        message: 'Logged in with demo account (DEV only)',
      };
    }
    // DEV DUMMY END

    // REAL API LOGIN
    const { data } = await api.post(API_CONFIG.ENDPOINTS.LOGIN, {
      email,
      password,
    });

    // Expected (assumption): { token, user, message? }
    return {
      success: true,
      token: data.token,
      user: data.user,
      message: data.message,
    };
  } catch (error) {
    console.error('[Auth] Login error:', error);

    const message =
      error?.data?.message ||
      error?.message ||
      'Login failed. Please check your credentials.';

    return {
      success: false,
      error: message,
      originalError: error,
    };
  }
};

/**
 * Create User (Pre-signup, email/password)
 * POST /auth/create-user
 */
export const createUser = async ({
  name,
  email,
  password,
  planType = 'monthly',
}) => {
  try {
    const { data } = await api.post(API_CONFIG.ENDPOINTS.REGISTER, {
      name,
      email,
      password,
      planType,
    });

    // data: { message: "Proceed to payment", tempUser: {...} }
    return {
      success: true,
      tempUser: data.tempUser,
      message: data.message || 'Proceed to payment',
    };
  } catch (error) {
    console.error('[Auth] Create user error:', error);

    let message = 'Unable to sign up. Please try again.';

    if (error?.status === 400 && error?.data?.message) {
      message = error.data.message;
    } else if (error?.status === 409) {
      message = 'Email already exists';
    } else if (error?.message) {
      message = error.message;
    }

    return {
      success: false,
      error: message,
      originalError: error,
    };
  }
};

/**
 * Aliases so existing code using register/signup still works.
 */
export const register = createUser;
export const signup = createUser;

/**
 * Apple Signup
 * POST /apple/signup
 * Body: { identityToken, name, planType? }
 */
export const appleSignup = async ({
  identityToken,
  name,
  planType,
} = {}) => {
  try {
    const { data } = await api.post(API_CONFIG.ENDPOINTS.APPLE_SIGNUP, {
      identityToken,
      name,
      planType,
    });

    // Expected: { token, user, isNewUser?, message? }
    return {
      success: true,
      token: data.token,
      user: data.user,
      isNewUser: data.isNewUser ?? true,
      message: data.message,
    };
  } catch (error) {
    console.error('[Auth] Apple signup error:', error);

    const message =
      error?.data?.message ||
      error?.message ||
      'Apple Sign Up failed. Please try again.';

    return {
      success: false,
      error: message,
      originalError: error,
    };
  }
};

/**
 * Apple Login
 * POST /apple/login
 * Body: { identityToken }
 */
export const appleLogin = async ({
  identityToken,
} = {}) => {
  try {
    const { data } = await api.post(API_CONFIG.ENDPOINTS.APPLE_LOGIN, {
      identityToken,
    });

    // Expected: { token, user, isNewUser?, message? }
    return {
      success: true,
      token: data.token,
      user: data.user,
      isNewUser: data.isNewUser ?? false,
      message: data.message,
    };
  } catch (error) {
    console.error('[Auth] Apple login error:', error);

    const message =
      error?.data?.message ||
      error?.message ||
      'Apple Sign In failed. Please try again.';

    return {
      success: false,
      error: message,
      originalError: error,
    };
  }
};

/**
 * Logout (best-effort)
 * POST /auth/logout
 */
export const logout = async () => {
  try {
    await api.post(API_CONFIG.ENDPOINTS.LOGOUT);
  } catch (error) {
    console.warn(
      '[Auth] Logout API error (ignored):',
      error?.message || error
    );
  }
};

/**
 * Forgot Password
 * POST /auth/forgot-password
 * NOTE: This throws on error – ForgotPasswordScreen catches it.
 */
export const requestPasswordReset = async (email) => {
  const { data } = await api.post(API_CONFIG.ENDPOINTS.FORGOT_PASSWORD, {
    email,
  });
  return data;
};

export default {
  login,
  createUser,
  register,
  signup,
  appleSignup,
  appleLogin,
  logout,
  requestPasswordReset,
}; 