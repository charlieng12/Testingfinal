import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';

import { ScreenWrapper, Input, Button, Text } from '../../components/common';
import { AuthHeader } from '../../components/auth';
import { authService } from '../../services';
import { colors, spacing } from '../../theme';

const ForgotPasswordScreen = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSend = async () => {
    setError(null);
    setLoading(true);
    try {
      await authService.requestPasswordReset(email);
      setSent(true);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          'Unable to send reset link. Please try again.'
      );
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
        title="Reset password"
        subtitle="Enter your email and we’ll send you a reset link."
        showLogo
        showBack
      />

      <View style={{ marginTop: spacing.md }}>
        <Input
          label="Email"
          placeholder="you@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        {error && (
          <Text
            variant="caption"
            color="error"
            style={{ marginBottom: spacing.sm }}
          >
            {error}
          </Text>
        )}

        {sent && !error && (
          <Text
            variant="caption"
            color="success"
            style={{ marginBottom: spacing.sm }}
          >
            Reset link sent. Please check your inbox.
          </Text>
        )}

        <Button
          title="Send reset link"
          onPress={handleSend}
          loading={loading}
          fullWidth
          style={{ marginTop: spacing.sm }}
        />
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
});

export default ForgotPasswordScreen; 