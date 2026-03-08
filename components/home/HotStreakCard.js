import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Text, Avatar } from '../common';
import { colors, spacing, borderRadius, shadows } from '../../theme';

const HotStreakCard = ({
  player,
  streakCount = 0,
  propType,
  line,
  hitRate,
  onPress,
  size = 'medium',
  style,
  ...props
}) => {
  const {
    name: playerName,
    team,
    image: playerImage,
  } = player || {};

  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return { width: 130, avatarSize: 'small' };
      case 'large':
        return { width: 190, avatarSize: 'large' };
      case 'medium':
      default:
        return { width: 160, avatarSize: 'medium' };
    }
  };

  const sizeStyles = getSizeStyles();

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={[styles.container, { width: sizeStyles.width }, style]}
      {...props}
    >
      <LinearGradient
        colors={colors.gradients.hot}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.overlay} />

        <View style={styles.streakBadge}>
          <Ionicons name="flame" size={14} color={colors.secondary} />
          <Text style={styles.streakText}>{streakCount} GAME STREAK</Text>
        </View>

        <Avatar
          source={playerImage ? { uri: playerImage } : null}
          name={playerName}
          size={sizeStyles.avatarSize}
          showBorder
          borderColor={colors.secondary}
          style={styles.avatar}
        />

        <Text
          variant="bodyMedium"
          numberOfLines={1}
          style={styles.playerName}
        >
          {playerName?.split(' ')[0]}
        </Text>
        <Text variant="micro" color="muted" style={styles.team}>
          {team}
        </Text>

        <View style={styles.propTag}>
          <Text style={styles.propText}>{propType}</Text>
          {line && <Text style={styles.propLine}>O {line}</Text>}
        </View>

        {hitRate !== undefined && (
          <Text variant="caption" color="secondary" style={styles.hitRate}>
            {hitRate}% hit L10
          </Text>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
};

export default HotStreakCard;

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    ...shadows.card,
    marginRight: spacing.ms,
  },
  gradient: {
    flex: 1,
    padding: spacing.md,
    alignItems: 'center',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  streakBadge: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.55)',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: borderRadius.full,
  },
  streakText: {
    color: colors.secondary,
    fontSize: 11,
    fontWeight: '700',
    marginLeft: 4,
  },
  avatar: {
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  playerName: {
    color: colors.white,
    textAlign: 'center',
  },
  team: {
    marginTop: 2,
  },
  propTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.45)',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: borderRadius.full,
    marginTop: spacing.sm,
  },
  propText: {
    color: colors.white,
    fontSize: 11,
    fontWeight: '600',
  },
  propLine: {
    color: colors.secondary,
    fontSize: 11,
    fontWeight: '700',
    marginLeft: spacing.xs,
  },
  hitRate: {
    marginTop: spacing.xs,
  },
}); 