import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Platform,
  Alert,
  ActivityIndicator,
  Linking,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import appleAuth, {
  AppleAuthRequestScope,
  AppleAuthRequestOperation,
} from '@invertase/react-native-apple-authentication';
import { Ionicons } from '@expo/vector-icons';

import {
  ScreenWrapper,
  Input,
  Text,
  GradientButton,
} from '../../components/common';
import { AuthHeader, PasswordInput } from '../../components/auth';
import { useAuth } from '../../hooks';
import { AUTH_SCREENS } from '../../constants';
import { authService } from '../../services';
import { AUTH_WEB_URLS } from '../../constants/config';
import { colors, spacing, borderRadius } from '../../theme';

const BG_IMAGE = require('../../../assets/images/loginscreen.jpeg'); // change to your login background if needed

const LoginScreen = () => {
  const navigation = useNavigation();
  const { login: contextLogin, loading: contextLoading } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [appleLoading, setAppleLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleLogin = async () => {
    if (!email || !password) {
      setError('Please enter both email and password');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setError(null);
    setLoading(true);

    try {
      const result = await authService.login(email, password);

      if (result.success) {
        await contextLogin({
          email,
          password,
          token: result.token,
          user: result.user,
        });
      } else {
        setError(
          result.error || 'Login failed. Please check your credentials.'
        );
      }
    } catch (err) {
      console.error('[Login] Error:', err);
      setError(err.message || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleAppleLogin = async () => {
    if (Platform.OS !== 'ios' || !appleAuth.isSupported) {
      Alert.alert(
        'Apple Login Not Available',
        'Apple login is only available on supported iOS devices.'
      );
      return;
    }

    setError(null);
    setAppleLoading(true);

    try {
      const appleAuthRequestResponse = await appleAuth.performRequest({
        requestedOperation: AppleAuthRequestOperation.LOGIN,
        requestedScopes: [
          AppleAuthRequestScope.FULL_NAME,
          AppleAuthRequestScope.EMAIL,
        ],
      });

      const {
        email: appleEmail,
        fullName,
        identityToken,
      } = appleAuthRequestResponse;

      if (!identityToken) {
        setError('Apple Sign In failed. No identity token returned.');
        return;
      }

      let name = '';
      if (fullName) {
        name = [fullName.givenName, fullName.familyName]
          .filter(Boolean)
          .join(' ');
      }

      const result = await authService.appleLogin({
        identityToken,
      });

      if (result.success) {
        await contextLogin({
          email: result.user?.email || appleEmail,
          token: result.token,
          user: result.user,
        });

        if (result.isNewUser) {
          Alert.alert('Welcome!', 'Your account has been created successfully.');
        }
      } else {
        setError(result.error || 'Apple Sign In failed. Please try again.');
      }
    } catch (err) {
      if (err && err.code === appleAuth.Error.CANCELED) {
        console.log('[Apple Login] User canceled');
      } else {
        console.error('[Apple Login] Error:', err);
        setError('Apple Sign In failed. Please try again.');
      }
    } finally {
      setAppleLoading(false);
    }
  };

  const handleContinueWithApple = () => {
    if (Platform.OS === 'ios' && appleAuth.isSupported) {
      handleAppleLogin();
    } else {
      Alert.alert(
        'Apple Login Not Available',
        'You are using Android. Apple login is only available on iOS devices.'
      );
    }
  };

  const handleContinueWithAndroid = async () => {
    if (Platform.OS === 'android') {
      try {
        await Linking.openURL(AUTH_WEB_URLS.SIGNUP);
      } catch (err) {
        console.error('[Login] Open signup URL error:', err);
        Alert.alert('Error', 'Unable to open sign up page. Please try again.');
      }
    } else {
      Alert.alert(
        'Use Apple Login',
        'You are on iOS. Please use "Continue with Apple" instead.'
      );
    }
  };

  const goToForgot = () =>
    navigation.navigate(AUTH_SCREENS.FORGOT_PASSWORD);

  return (
    <ScreenWrapper
      safe
      scroll
      keyboardAvoiding
      backgroundColor={colors.black}
      contentContainerStyle={styles.content}
    >
      {/* Background */}
      <View style={styles.bgContainer} pointerEvents="none">
        <Image
          source={BG_IMAGE}
          style={styles.bgImage}
          resizeMode="cover"
        />
        <View style={styles.bgOverlay} />
      </View>

      <View style={styles.inner}>
        <AuthHeader
          title="Welcome back"
          subtitle="Sign in to access your sports analytics dashboard."
          showLogo
          showBack={false}
        />

        <View style={styles.formContainer}>
          <Input
            label="Email"
            placeholder="you@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              setError(null);
            }}
            error={
              error && email.length === 0 ? 'Email is required' : undefined
            }
            style={styles.glassInput}
          />

          <PasswordInput
            label="Password"
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              setError(null);
            }}
            showStrength={false}
            showRequirements={false}
            error={
              error && password.length === 0
                ? 'Password is required'
                : undefined
            }
            inputStyle={styles.glassInput} 
          />

          {error && (
            <Text
              variant="caption"
              color="error"
              style={{ marginBottom: spacing.sm, marginTop: -spacing.sm }}
            >
              {error}
            </Text>
          )}

          <GradientButton
            title="Sign In"
            onPress={handleLogin}
            loading={loading || contextLoading}
            disabled={loading || contextLoading || appleLoading}
            fullWidth
            gradient={['#00C6FB', '#005BEA']}
            icon={null}         
            style={styles.signInButton}
            textStyle={{ fontWeight: '700' }}
          /> 

          <TouchableOpacity
            onPress={goToForgot}
            style={styles.forgot}
            disabled={loading || appleLoading}
          >
            <Text variant="caption" color="primary">
              Forgot password?
            </Text>
          </TouchableOpacity>
        </View>

        {/* Divider */}
        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text variant="caption" color="muted" style={styles.dividerText}>
            or continue with
          </Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Social buttons */}
        <View style={styles.socialRow}>
          {/* Continue with Apple */}
          <TouchableOpacity
            style={styles.appleButton}
            onPress={handleContinueWithApple}
            activeOpacity={0.9}
            disabled={appleLoading}
          >
            {appleLoading && Platform.OS === 'ios' ? (
              <ActivityIndicator size="small" color={colors.black} />
            ) : (
              <>
                <Ionicons
                  name="logo-apple"
                  size={20}
                  color={colors.black}
                  style={styles.socialIcon}
                />
                <Text style={styles.appleButtonText}>Continue with Apple</Text>
              </>
            )}
          </TouchableOpacity>

          {/* Continue with Android */}
          <TouchableOpacity
            style={styles.googleButton}
            onPress={handleContinueWithAndroid}
            activeOpacity={0.9}
          >
            <Ionicons
              name="logo-google"
              size={20}
              color={colors.white}
              style={styles.socialIcon}
            />
            <Text style={styles.googleButtonText}>
              Continue with Android
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxxl * 2,
  },
  bgContainer: {
    ...StyleSheet.absoluteFillObject,
  },
  bgImage: {
    width: '100%',
    height: '100%',
  },
  bgOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.65)',
  },
  inner: {
    flex: 1,
    paddingTop: spacing.lg,
    paddingBottom: spacing.lg,
    justifyContent: 'flex-start',
  },
  formContainer: {
    marginTop: spacing.lg,
  },
  glassInput: {
    backgroundColor: 'rgba(15,23,42,0.8)',
    borderColor: '#38BDF8',
    shadowColor: '#22D3EE',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.35,
    shadowRadius: 18,
    elevation: 8,
  },
  signInButton: {
    marginTop: spacing.md,
    borderRadius: borderRadius.full,
  },
  forgot: {
    marginTop: spacing.sm,
    alignSelf: 'flex-end',
    paddingVertical: spacing.xs,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.lg,
    marginBottom: spacing.md,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  dividerText: {
    marginHorizontal: spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  socialIcon: {
    marginRight: spacing.sm,
  },
  appleButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.full,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  appleButtonText: {
    color: colors.black,
    fontSize: 13,
    fontWeight: '600',
  },
  googleButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.full,
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  googleButtonText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '600',
  },
});

export default LoginScreen; 