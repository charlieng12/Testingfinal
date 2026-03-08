import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';

import Text from '../common/Text';
import { colors, spacing, borderRadius } from '../../theme';

const AuthHeader = ({
  title,
  subtitle,
  showLogo = true,
  showBack = false,
}) => {
  const navigation = useNavigation();

  const handleBack = () => {
    if (navigation.canGoBack()) navigation.goBack();
  };

  return (
    <View style={styles.container}>
      {showBack && (
        <TouchableOpacity
          onPress={handleBack}
          style={styles.backButton}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="chevron-back" size={24} color={colors.textSecondary} />
        </TouchableOpacity>
      )}

      {showLogo && (
        <View style={styles.logoContainer}>
          <LinearGradient
            colors={colors.gradients.primary}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.logoRing}
          >
            <View style={styles.logoInner}>
              <Text style={styles.logoText}>PE</Text>
            </View>
          </LinearGradient>
        </View>
      )}

      <Text variant="h1" style={styles.title}>
        {title}
      </Text>
      {subtitle && (
        <Text variant="body" color="muted" style={styles.subtitle}>
          {subtitle}
        </Text>
      )}
    </View>
  );
};

const LOGO_SIZE = 72;

const styles = StyleSheet.create({
  container: {
    marginTop: spacing.lg,
    marginBottom: spacing.lg,
  },
  backButton: {
    marginBottom: spacing.sm,
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  logoRing: {
    width: LOGO_SIZE + 12,
    height: LOGO_SIZE + 12,
    borderRadius: (LOGO_SIZE + 12) / 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoInner: {
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    borderRadius: LOGO_SIZE / 2,
    backgroundColor: colors.backgroundSecondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    color: colors.primary,
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: 2,
  },
  title: {
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  subtitle: {
    textAlign: 'center',
  },
});

export default AuthHeader; 