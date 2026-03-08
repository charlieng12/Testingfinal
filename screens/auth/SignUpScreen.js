import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Platform, Linking } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { ScreenWrapper, Input, Button, Text } from '../../components/common';
import { AuthHeader, PasswordInput } from '../../components/auth';
import { authService } from '../../services';
import { AUTH_SCREENS } from '../../constants';
import { colors, spacing, borderRadius } from '../../theme';
import { AUTH_WEB_URLS } from '../../constants/config';

const PLANS = [
  {
    id: 'monthly',
    label: 'Monthly',
    price: '$9.99/mo',
    description: 'Billed monthly',
    recommended: false,
  },
  {
    id: 'yearly',
    label: 'Yearly',
    price: '$99.99/yr',
    description: 'Save 20% • Best Value',
    recommended: true,
  },
];

const SignUpScreen = () => {
  const navigation = useNavigation();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [planType, setPlanType] = useState('monthly');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [infoMessage, setInfoMessage] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  const [passwordValid, setPasswordValid] = useState(false);

  const goToLogin = () => navigation.navigate(AUTH_SCREENS.LOGIN);

  const validateForm = () => {
    const errors = {};

    if (!name || name.trim().length < 2) {
      errors.name = 'Name must be at least 2 characters';
    }

    if (!email || !email.includes('@')) {
      errors.email = 'Please enter a valid email';
    }

    if (!password || password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSignUp = async () => {
    setError(null);
    setInfoMessage(null);

    // ANDROID: open website for signup + Stripe
    if (Platform.OS === 'android') {
      try {
        await Linking.openURL(AUTH_WEB_URLS.SIGNUP);
      } catch (err) {
        console.error('[SignUp] Open signup URL error:', err);
        setError('Unable to open sign up page. Please try again.');
      }
      return;
    }

    // iOS (and others): in-app pre-signup with backend
    if (!validateForm()) {
      setError('Please fix the errors above');
      return;
    }

    if (!passwordValid) {
      setError('Please choose a stronger password');
      return;
    }

    setLoading(true);
    try {
      const result = await authService.createUser({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
        planType,
      });

      if (result.success) {
        setInfoMessage(result.message || 'Proceed to payment.');
      } else {
        setError(result.error || 'Unable to sign up. Please try again.');
      }
    } catch (err) {
      console.error('[SignUp] Error:', err);
      setError(err.message || 'Unable to sign up. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenWrapper
      safe
      scroll
      keyboardAvoiding
      backgroundColor={colors.transparent}
      contentContainerStyle={styles.content}
    >
      <AuthHeader
        title="Create account"
        subtitle="Build smarter props and parlays with data."
        showLogo
        showBack
      />

      <View style={{ marginTop: spacing.md }}>
        {/* Name */}
        <Input
          label="Name"
          placeholder="Your name"
          value={name}
          onChangeText={(text) => {
            setName(text);
            setError(null);
            setInfoMessage(null);
            if (fieldErrors.name) {
              setFieldErrors({ ...fieldErrors, name: undefined });
            }
          }}
          error={fieldErrors.name}
        />

        {/* Email */}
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
            setInfoMessage(null);
            if (fieldErrors.email) {
              setFieldErrors({ ...fieldErrors, email: undefined });
            }
          }}
          error={fieldErrors.email}
        />

        {/* Password */}
        <PasswordInput
          label="Password"
          value={password}
          onChangeText={(text) => {
            setPassword(text);
            setError(null);
            setInfoMessage(null);
            if (fieldErrors.password) {
              setFieldErrors({ ...fieldErrors, password: undefined });
            }
          }}
          showStrength
          showRequirements
          minLength={6}
          onValidationChange={setPasswordValid}
        />

        {/* Plan selection */}
        <View style={styles.planSection}>
          <Text variant="label" color="muted" style={styles.planLabel}>
            Choose Your Plan
          </Text>

          <View style={styles.plansContainer}>
            {PLANS.map((plan) => {
              const active = planType === plan.id;
              return (
                <TouchableOpacity
                  key={plan.id}
                  activeOpacity={0.7}
                  onPress={() => setPlanType(plan.id)}
                  style={[
                    styles.planCard,
                    active && styles.planCardActive,
                  ]}
                >
                  {plan.recommended && (
                    <View style={styles.recommendedBadge}>
                      <Text style={styles.recommendedText}>RECOMMENDED</Text>
                    </View>
                  )}

                  <View style={styles.planRadio}>
                    <View
                      style={[
                        styles.radioOuter,
                        active && styles.radioOuterActive,
                      ]}
                    >
                      {active && <View style={styles.radioInner} />}
                    </View>
                  </View>

                  <View style={styles.planContent}>
                    <Text variant="h3">{plan.label}</Text>
                    <Text variant="caption" color="muted">
                      {plan.description}
                    </Text>
                  </View>

                  <Text variant="h3" style={styles.planPrice}>
                    {plan.price}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text variant="caption" color="muted" style={styles.planNote}>
            You’ll be prompted to complete payment to activate your account.
          </Text>
        </View>

        {/* Error */}
        {error && (
          <Text
            variant="caption"
            color="error"
            style={{ marginBottom: spacing.sm, textAlign: 'center' }}
          >
            {error}
          </Text>
        )}

        {/* Info / Proceed to payment */}
        {infoMessage && !error && (
          <Text
            variant="caption"
            color="success"
            style={{ marginBottom: spacing.sm, textAlign: 'center' }}
          >
            {infoMessage}
          </Text>
        )}

        <Button
          title={
            planType === 'monthly'
              ? 'Start Monthly Plan'
              : 'Start Yearly Plan'
          }
          onPress={handleSignUp}
          loading={loading}
          disabled={loading}
          fullWidth
          style={{ marginTop: spacing.sm }}
        />
      </View>

      <View style={styles.footer}>
        <Text variant="caption" color="muted">
          Already have an account?{' '}
          <Text
            variant="caption"
            color="primary"
            onPress={goToLogin}
            style={{ fontWeight: '600' }}
          >
            Sign in
          </Text>
        </Text>
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  content: {
    paddingTop: spacing.lg,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxxl * 2,
  },
  planSection: {
    marginTop: spacing.md,
    marginBottom: spacing.md,
  },
  planLabel: {
    marginBottom: spacing.sm,
  },
  plansContainer: {
    gap: spacing.sm,
  },
  planCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.backgroundSecondary,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    borderWidth: 2,
    borderColor: colors.border,
    position: 'relative',
  },
  planCardActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primary + '15',
  },
  recommendedBadge: {
    position: 'absolute',
    top: -8,
    right: spacing.md,
    backgroundColor: colors.secondary,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.full,
  },
  recommendedText: {
    fontSize: 9,
    fontWeight: '800',
    color: colors.black,
    letterSpacing: 0.5,
  },
  planRadio: {
    marginRight: spacing.sm,
  },
  radioOuter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioOuterActive: {
    borderColor: colors.primary,
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.primary,
  },
  planContent: {
    flex: 1,
  },
  planPrice: {
    color: colors.primary,
  },
  planNote: {
    marginTop: spacing.sm,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  footer: {
    marginTop: spacing.lg,
    alignItems: 'center',
  },
});

export default SignUpScreen; 