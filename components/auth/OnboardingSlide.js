import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Text from '../common/Text';
import { colors, spacing } from '../../theme';

const OnboardingSlide = ({ image, title, subtitle }) => {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={colors.gradients.card}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.heroWrapper}
      >
        <View style={styles.heroCircle}>
          <Image
            source={image}
            style={styles.heroImage}
            resizeMode="cover"
          />
        </View>
      </LinearGradient>

      <View style={styles.textContainer}>
        <Text variant="h1" align="center" style={styles.title}>
          {title}
        </Text>
        <Text
          variant="body"
          color="muted"
          align="center"
          style={styles.subtitle}
        >
          {subtitle}
        </Text>
      </View>
    </View>
  );
};

const HERO_SIZE = 260;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  heroWrapper: {
    width: HERO_SIZE,
    height: HERO_SIZE,
    borderRadius: HERO_SIZE / 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  heroCircle: {
    width: HERO_SIZE - 40,
    height: HERO_SIZE - 40,
    borderRadius: (HERO_SIZE - 40) / 2,
    overflow: 'hidden',
    backgroundColor: colors.backgroundSecondary,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  textContainer: {
    paddingHorizontal: spacing.lg,
  },
  title: {
    marginBottom: spacing.sm,
  },
  subtitle: {
    maxWidth: 320,
    alignSelf: 'center',
    lineHeight: 22,
  },
});

export default OnboardingSlide; 