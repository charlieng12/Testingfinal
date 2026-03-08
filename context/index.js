import React from 'react';
import { AuthProvider, AuthContext } from './AuthContext';
import { ParlayProvider, ParlayContext } from './ParlayContext';
export { AuthContext } from './AuthContext';
export { ParlayContext } from './ParlayContext';

/**
 * AppProviders
 * Wraps the app with all context providers.
 *
 * Usage in App.js:
 * <AppProviders>
 *   <AppNavigator />
 * </AppProviders>
 */
export const AppProviders = ({ children }) => (
  <AuthProvider>
    <ParlayProvider>{children}</ParlayProvider>
  </AuthProvider>
);

export default AppProviders; 