import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Image,
  Dimensions,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context'; 

import { Text, GradientButton } from '../../components/common';
import { AUTH_SCREENS } from '../../constants';
import { colors, spacing, borderRadius } from '../../theme';
import { useAuth } from '../../hooks';

const { width, height } = Dimensions.get('window');

const slides = [
  {
    key: 'lebron',
    title: 'Not Just a Bet',
    highlight: 'A Winning System.',
    subtitle: 'Track LeBron and NBA props with real-time hit rates and charts.',
    image: require('../../../assets/images/lebron.png'), 
  },
  {
    key: 'messi',
    title: 'Precision Analytics',
    highlight: 'For Every Match.',
    subtitle: 'Messi, MLS, UCL - Get the sharpest edge on every soccer game.',
    image: require('../../../assets/images/messi.png'),
  },
  {
    key: 'mahomes',
    title: 'Build Smart Parlays',
    highlight: 'With Confidence.',
    subtitle: 'Patrick Mahomes passing yards? Check correlation before you bet.',
    image: require('../../../assets/images/mahomes.png'),
  },
];

const OnboardingScreen = () => {
  const navigation = useNavigation();
  const { completeOnboarding, onboardingCompleted } = useAuth();
  const insets = useSafeAreaInsets();
  const [index, setIndex] = useState(0);

  const isLast = index === slides.length - 1;
  const currentSlide = slides[index];

  useEffect(() => {
    if (onboardingCompleted) {
      navigation.replace(AUTH_SCREENS.LOGIN);
    }
  }, [onboardingCompleted, navigation]);

  const finishOnboarding = async () => {
    if (completeOnboarding) {
      await completeOnboarding();
    }
    navigation.replace(AUTH_SCREENS.LOGIN);
  };

  const handleNext = () => {
    if (isLast) {
      finishOnboarding();
    } else {
      setIndex((prev) => prev + 1);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      <Image
        source={currentSlide.image}
        style={styles.backgroundImage}
        resizeMode="cover"
      />

      <LinearGradient
        // ✅ FIXED: Matching lengths for colors and locations
        colors={['transparent', 'rgba(0,0,0,0.6)', '#000000']}
        locations={[0, 0.5, 1]} 
        style={styles.gradientOverlay}
      />

      <View 
        style={[
          styles.contentContainer, 
          { paddingBottom: insets.bottom + spacing.lg } 
        ]}
      >
        <View style={styles.textWrapper}>
          <Text variant="display" style={styles.title}>
            {currentSlide.title}
          </Text>
          <Text
            variant="h1" 
            style={[styles.highlight, { color: colors.primary }]} // Using Primary Neon Green
          >
            {currentSlide.highlight}
          </Text>
          <Text
            variant="bodyLarge"
            color="textSecondary"
            style={styles.subtitle}
          >
            {currentSlide.subtitle}
          </Text>
        </View>

        <View style={styles.footer}>
          <View style={styles.pagination}>
            {slides.map((_, i) => (
              <View
                key={i}
                style={[
                  styles.dot,
                  i === index ? styles.dotActive : styles.dotInactive,
                ]}
              />
            ))}
          </View>

          <View style={styles.buttonRow}>
            <TouchableOpacity
              onPress={finishOnboarding}
              style={styles.skipButton}
            >
              <Text
                variant="body"
                color="textMuted"
                style={{ fontWeight: '600' }}
              >
                {isLast ? '' : 'Skip'}
              </Text>
            </TouchableOpacity>

            <GradientButton
              title={isLast ? "Start" : "Next"}
              onPress={handleNext}
              icon="arrow-forward"
              iconPosition="right"
              style={styles.nextButton}
              textStyle={{ fontWeight: '700', fontSize: 16 }}
            />
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000', 
  },
  backgroundImage: {
    width: width,
    height: height,
    position: 'absolute',
    top: 0,
    left: 0,
  },
  gradientOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: height * 0.85, 
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: spacing.lg,
  },
  textWrapper: {
    marginBottom: spacing.xl,
  },
  title: {
    color: '#FFFFFF',
    textAlign: 'left',
    marginBottom: spacing.xxs,
    fontSize: 36,
    fontWeight: '800',
    lineHeight: 42,
  },
  highlight: {
    textAlign: 'left',
    marginBottom: spacing.sm,
    fontSize: 36,
    fontWeight: '800',
    lineHeight: 44,
  },
  subtitle: {
    color: '#A1A1AA', 
    textAlign: 'left',
    fontSize: 16,
    lineHeight: 24,
    maxWidth: '90%',
  },
  footer: {
    gap: spacing.lg,
  },
  pagination: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: spacing.md,
  },
  dot: {
    height: 6,
    borderRadius: 3,
  },
  dotActive: {
    width: 32,
    backgroundColor: colors.primary, 
  },
  dotInactive: {
    width: 8,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  buttonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  skipButton: {
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  nextButton: {
    width: 120, 
    height: 50,
    borderRadius: borderRadius.full,
  },
});

export default OnboardingScreen; 