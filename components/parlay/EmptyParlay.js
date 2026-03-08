import React, {
  useEffect,
  useRef,
} from 'react';
import {
  View,
  StyleSheet,
  Animated,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Text } from '../common';
import {
  colors,
  spacing,
  borderRadius,
} from '../../theme';

const EmptyParlay = ({
  title = 'No Picks Yet',
  message = 'Add player props to build your parlay.',
  onAddPress,
  addButtonText = 'Browse Props',
  showTips = true,
  showIllustration = true,
  animated = true,
  style,
  ...props
}) => {
  const fadeAnim =
    useRef(
      new Animated.Value(0)
    ).current;
  const scaleAnim =
    useRef(
      new Animated.Value(0.9)
    ).current;

  useEffect(() => {
    if (animated) {
      Animated.parallel([
        Animated.timing(
          fadeAnim,
          {
            toValue: 1,
            duration: 400,
            useNativeDriver: true,
          }
        ),
        Animated.spring(
          scaleAnim,
          {
            toValue: 1,
            friction: 8,
            useNativeDriver: true,
          }
        ),
      ]).start();
    } else {
      fadeAnim.setValue(1);
      scaleAnim.setValue(1);
    }
  }, [animated, fadeAnim, scaleAnim]);

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: fadeAnim,
          transform: [
            { scale: scaleAnim },
          ],
        },
        style,
      ]}
      {...props}
    >
      {showIllustration && (
        <View
          style={
            styles.illustrationContainer
          }
        >
          <View
            style={[
              styles.circle,
              styles.circleOuter,
            ]}
          />
          <View
            style={[
              styles.circle,
              styles.circleMiddle,
            ]}
          />
          <View
            style={[
              styles.circle,
              styles.circleInner,
            ]}
          >
            <Ionicons
              name="layers"
              size={48}
              color={colors.primary}
            />
          </View>
        </View>
      )}

      <Text
        variant="h2"
        align="center"
        style={styles.title}
      >
        {title}
      </Text>
      <Text
        variant="body"
        color="muted"
        align="center"
        style={styles.message}
      >
        {message}
      </Text>

      {onAddPress && (
        <TouchableOpacity
          onPress={onAddPress}
          activeOpacity={0.9}
          style={styles.addButton}
        >
          <LinearGradient
            colors={
              colors.gradients.primary
            }
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={
              styles.addButtonGradient
            }
          >
            <Ionicons
              name="search"
              size={20}
              color={
                colors.textInverse
              }
            />
            <Text
              style={
                styles.addButtonText
              }
            >
              {addButtonText}
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      )}
    </Animated.View>
  );
};

export default EmptyParlay;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical:
      spacing.xxl,
    paddingHorizontal:
      spacing.lg,
  },
  illustrationContainer: {
    width: 140,
    height: 140,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom:
      spacing.lg,
  },
  circle: {
    position: 'absolute',
    borderRadius: 100,
  },
  circleOuter: {
    width: 140,
    height: 140,
    backgroundColor:
      colors.primary + '33',
  },
  circleMiddle: {
    width: 110,
    height: 110,
    backgroundColor:
      colors.primary + '66',
  },
  circleInner: {
    width: 80,
    height: 80,
    backgroundColor:
      colors.backgroundSecondary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor:
      colors.primary,
  },
  title: {
    marginBottom:
      spacing.sm,
  },
  message: {
    maxWidth: 280,
    lineHeight: 22,
    marginBottom:
      spacing.lg,
  },
  addButton: {
    borderRadius:
      borderRadius.sm,
    overflow: 'hidden',
    marginBottom:
      spacing.xl,
  },
  addButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:
      'center',
    paddingVertical:
      spacing.ms,
    paddingHorizontal:
      spacing.xl,
  },
  addButtonText: {
    color: colors.textInverse,
    fontSize: 16,
    fontWeight: '600',
    marginLeft:
      spacing.sm,
  },
}); 