import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme';

const TabBarIcon = ({
  name,
  focused = false,
  size = 24,
  activeColor = colors.primary,
  inactiveColor = colors.textMuted,
  showGlow = true,
  badge,
  style,
  ...props
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (focused) {
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1.15,
          useNativeDriver: true,
          tension: 300,
          friction: 10,
        }),
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          useNativeDriver: true,
          tension: 300,
          friction: 10,
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [focused, glowAnim, scaleAnim]);

  const baseName = name.replace('-outline', '');
  const iconName = focused ? baseName : `${baseName}-outline`;

  const renderBadge = () => {
    if (!badge) return null;
    const displayBadge = badge > 99 ? '99+' : badge.toString();

    return (
      <View style={styles.badgeContainer}>
        <View style={styles.badge}>
          <Animated.Text style={styles.badgeText}>
            {displayBadge}
          </Animated.Text>
        </View>
      </View>
    );
  };

  return (
    <View style={[styles.container, style]} {...props}>
      {showGlow && (
        <Animated.View
          style={[
            styles.glow,
            {
              opacity: glowAnim,
              backgroundColor: activeColor,
            },
          ]}
        />
      )}

      <Animated.View
        style={[
          styles.iconContainer,
          {
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <Ionicons
          name={iconName}
          size={size}
          color={focused ? activeColor : inactiveColor}
        />
      </Animated.View>

      {renderBadge()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  glow: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderRadius: 20,
    opacity: 0.15,
  },
  badgeContainer: {
    position: 'absolute',
    top: 4,
    right: 2,
  },
  badge: {
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.error,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
    borderWidth: 2,
    borderColor: colors.background,
  },
  badgeText: {
    color: colors.white,
    fontSize: 10,
    fontWeight: '700',
  },
});

export default TabBarIcon; 