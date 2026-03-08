import React from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Text, Divider } from '../common';
import { colors, spacing, borderRadius } from '../../theme';
import { FEATURES } from '../../constants/config';

const SocialButtons = ({
  onGooglePress,
  onApplePress,
  googleLoading = false,
  appleLoading = false,
  disabled = false,
  showDivider = true,
  dividerText = 'or continue with',
  layout = 'horizontal', // 'horizontal' | 'vertical' | 'icons'
  style,
  ...props
}) => {
  const showGoogle = FEATURES.GOOGLE_SIGN_IN;
  const showApple = FEATURES.APPLE_SIGN_IN && Platform.OS === 'ios';

  if (!showGoogle && !showApple) return null;

  const renderGoogleButton = () => {
    if (!showGoogle) return null;

    if (layout === 'icons') {
      return (
        <TouchableOpacity
          onPress={onGooglePress}
          disabled={disabled || googleLoading}
          style={[styles.iconButton, disabled && styles.disabled]}
          activeOpacity={0.8}
        >
          {googleLoading ? (
            <ActivityIndicator size="small" color={colors.textPrimary} />
          ) : (
            <Ionicons name="logo-google" size={24} color="#DB4437" />
          )}
        </TouchableOpacity>
      );
    }

    return (
      <TouchableOpacity
        onPress={onGooglePress}
        disabled={disabled || googleLoading}
        style={[
          styles.button,
          styles.googleButton,
          layout === 'horizontal' && styles.buttonHorizontal,
          disabled && styles.disabled,
        ]}
        activeOpacity={0.8}
      >
        {googleLoading ? (
          <ActivityIndicator size="small" color={colors.textPrimary} />
        ) : (
          <>
            <View style={styles.iconContainer}>
              <GoogleIcon />
            </View>
            <Text style={styles.buttonText}>Continue with Google</Text>
          </>
        )}
      </TouchableOpacity>
    );
  };

  const renderAppleButton = () => {
    if (!showApple) return null;

    if (layout === 'icons') {
      return (
        <TouchableOpacity
          onPress={onApplePress}
          disabled={disabled || appleLoading}
          style={[styles.iconButton, disabled && styles.disabled]}
          activeOpacity={0.8}
        >
          {appleLoading ? (
            <ActivityIndicator size="small" color={colors.textPrimary} />
          ) : (
            <Ionicons name="logo-apple" size={24} color={colors.white} />
          )}
        </TouchableOpacity>
      );
    }

    return (
      <TouchableOpacity
        onPress={onApplePress}
        disabled={disabled || appleLoading}
        style={[
          styles.button,
          styles.appleButton,
          layout === 'horizontal' && styles.buttonHorizontal,
          disabled && styles.disabled,
        ]}
        activeOpacity={0.8}
      >
        {appleLoading ? (
          <ActivityIndicator size="small" color={colors.white} />
        ) : (
          <>
            <Ionicons
              name="logo-apple"
              size={20}
              color={colors.white}
              style={styles.appleIcon}
            />
            <Text style={styles.appleButtonText}>Continue with Apple</Text>
          </>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, style]} {...props}>
      {showDivider && (
        <Divider label={dividerText} spacing={spacing.lg} />
      )}

      <View
        style={[
          styles.buttonsContainer,
          layout === 'horizontal' && styles.buttonsHorizontal,
          layout === 'icons' && styles.buttonsIcons,
        ]}
      >
        {renderGoogleButton()}
        {renderAppleButton()}
      </View>
    </View>
  );
};

const GoogleIcon = () => (
  <View style={styles.googleIconContainer}>
    <Text style={styles.googleIconText}>G</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  buttonsContainer: {
    gap: spacing.ms,
  },
  buttonsHorizontal: {
    flexDirection: 'row',
    gap: spacing.ms,
  },
  buttonsIcons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.md,
  },

  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 52,
    borderRadius: borderRadius.full,
    paddingHorizontal: spacing.md,
  },
  buttonHorizontal: {
    flex: 1,
  },

  googleButton: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  buttonText: {
    color: colors.textInverse,
    fontSize: 15,
    fontWeight: '600',
  },
  iconContainer: {
    marginRight: spacing.sm,
  },
  googleIconContainer: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#4285F4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  googleIconText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '700',
  },

  appleButton: {
    backgroundColor: colors.black,
  },
  appleIcon: {
    marginRight: spacing.sm,
  },
  appleButtonText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '600',
  },

  iconButton: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.full,
    backgroundColor: colors.backgroundElevated,
    borderWidth: 1,
    borderColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },

  disabled: {
    opacity: 0.6,
  },
});

export default SocialButtons; 