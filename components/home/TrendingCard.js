import React from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Text, Avatar } from '../common';
import {
  colors,
  spacing,
  borderRadius,
  shadows,
} from '../../theme';
import {
  getHitRateColor,
} from '../../utils/hitRateUtils';

const TrendingCard = ({
  player,
  prop,
  game,
  hitRate,
  stats,
  onPress,
  onAddToParlay,
  inParlay = false,
  variant = 'default',
  style,
  ...props
}) => {
  const {
    name: playerName,
    team,
    image: playerImage,
    position,
  } = player || {};

  const {
    type: propType,
    line,
    overUnder = 'Over',
  } = prop || {};

  const {
    opponent,
    time: gameTime,
  } = game || {};

  const {
    l5 = {
      percentage: 0,
      hits: 0,
      total: 5,
    },
    l10 = {
      percentage: 0,
      hits: 0,
      total: 10,
    },
    l25 = {
      percentage: 0,
      hits: 0,
      total: 25,
    },
    average = 0,
    differential = 0,
    trend = 'neutral',
    isHot = false,
    streakCount = 0,
  } = stats || {};

  const displayHitRate =
    hitRate || l10.percentage;
  const hitRateColor =
    getHitRateColor(displayHitRate);
  const isHero = variant === 'hero';

  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return {
          name: 'trending-up',
          label: 'HOT',
          color: colors.success,
        };
      case 'down':
        return {
          name: 'trending-down',
          label: 'COLD',
          color: colors.error,
        };
      default:
        return {
          name: 'remove',
          label: 'FLAT',
          color: colors.textMuted,
        };
    }
  };

  const trendIcon = getTrendIcon();

  return (
    <TouchableOpacity
      activeOpacity={0.92}
      onPress={onPress}
      style={[
        styles.outer,
        isHero && styles.outerHero,
        style,
      ]}
      {...props}
    >
      <LinearGradient
        colors={colors.gradients.card}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        {isHot && (
          <View style={styles.hotBadge}>
            <Ionicons
              name="flame"
              size={14}
              color={colors.secondary}
            />
            <Text
              style={styles.hotBadgeText}
            >
              {streakCount} GAME STREAK
            </Text>
          </View>
        )}

        <View style={styles.header}>
          <View style={styles.playerInfo}>
            <Avatar
              source={
                playerImage
                  ? { uri: playerImage }
                  : null
              }
              name={playerName}
              size={
                isHero
                  ? 'large'
                  : 'medium'
              }
              showBorder
              borderColor={hitRateColor}
            />
            <View style={styles.playerText}>
              <Text
                variant={
                  isHero ? 'h2' : 'h3'
                }
                numberOfLines={1}
                style={styles.playerName}
              >
                {playerName}
              </Text>
              <Text
                variant="caption"
                color="muted"
              >
                {team}{' '}
                {position &&
                  `• ${position}`}{' '}
                {opponent &&
                  `• vs ${opponent}`}
              </Text>
              {gameTime && (
                <Text
                  variant="micro"
                  color="muted"
                  style={styles.gameTime}
                >
                  {gameTime}
                </Text>
              )}
            </View>
          </View>

          <View style={styles.hitRateCircle}>
            <View
              style={[
                styles.hitRateInner,
                {
                  borderColor:
                    hitRateColor,
                },
              ]}
            >
              <Text
                style={[
                  styles.hitRateValue,
                  {
                    color:
                      hitRateColor,
                  },
                ]}
              >
                {displayHitRate}%
              </Text>
              <Text
                style={styles.hitRateLabel}
              >
                L10
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.propLine}>
          <View style={styles.propLeft}>
            <Text
              variant="caption"
              color="muted"
              style={styles.propType}
            >
              {propType}
            </Text>
            <View
              style={styles.lineRow}
            >
              <Text
                style={[
                  styles.overUnder,
                  {
                    color:
                      overUnder.toLowerCase() ===
                      'over'
                        ? colors.success
                        : colors.warning,
                  },
                ]}
              >
                {overUnder.toUpperCase()}
              </Text>
              <Text
                style={styles.lineValue}
              >
                {line}
              </Text>
            </View>
          </View>

          <View style={styles.propRight}>
            {onAddToParlay && (
              <TouchableOpacity
                onPress={(e) => {
                  e.stopPropagation?.();
                  onAddToParlay();
                }}
                hitSlop={{
                  top: 6,
                  bottom: 6,
                  left: 6,
                  right: 6,
                }}
                style={styles.addIconButton}
              >
                <Ionicons
                  name={
                    inParlay
                      ? 'checkmark-circle'
                      : 'add-circle-outline'
                  }
                  size={18}
                  color={
                    inParlay
                      ? colors.success
                      : colors.primary
                  }
                />
              </TouchableOpacity>
            )}

            <View
              style={styles.trendPill}
            >
              <Ionicons
                name={trendIcon.name}
                size={14}
                color={trendIcon.color}
              />
              <Text
                style={[
                  styles.trendText,
                  {
                    color:
                      trendIcon.color,
                  },
                ]}
              >
                {trendIcon.label}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.quickStats}>
          <QuickStat label="L5" stat={l5} />
          <View
            style={styles.quickDivider}
          />
          <QuickStat
            label="L10"
            stat={l10}
            highlight
          />
          <View
            style={styles.quickDivider}
          />
          <QuickStat
            label="L25"
            stat={l25}
          />
        </View>

        <View style={styles.miniStats}>
          <View style={styles.miniItem}>
            <Text
              variant="caption"
              color="muted"
            >
              Average
            </Text>
            <Text
              style={styles.miniValue}
            >
              {average.toFixed(1)}
            </Text>
          </View>
          <View style={styles.miniItem}>
            <Text
              variant="caption"
              color="muted"
            >
              vs Line
            </Text>
            <Text
              style={[
                styles.miniValue,
                {
                  color:
                    differential >= 0
                      ? colors.success
                      : colors.error,
                },
              ]}
            >
              {differential >= 0
                ? '+'
                : ''}
              {differential.toFixed(1)}
            </Text>
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const QuickStat = ({
  label,
  stat,
  highlight = false,
}) => {
  const color = getHitRateColor(
    stat?.percentage || 0
  );

  return (
    <View style={styles.quickStat}>
      <Text
        style={[
          styles.quickValue,
          highlight && { color },
        ]}
      >
        {stat?.percentage ?? '--'}%
      </Text>
      <Text
        variant="micro"
        color="muted"
      >
        {label} • {stat?.hits ?? '--'}/
        {stat?.total ?? '--'}
      </Text>
    </View>
  );
};

export const TrendingCardCompact = ({
  player,
  prop,
  hitRate,
  onPress,
  onAddToParlay,
  inParlay = false,
  style,
}) => {
  const hitRateColor =
    getHitRateColor(hitRate);

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={[
        styles.compactContainer,
        style,
      ]}
    >
      <Avatar
        source={
          player?.image
            ? {
                uri: player.image,
              }
            : null
        }
        name={player?.name}
        size="medium"
        showBorder
        borderColor={hitRateColor}
      />
      <View style={styles.compactInfo}>
        <Text
          variant="bodyMedium"
          numberOfLines={1}
        >
          {player?.name}
        </Text>
        <Text
          variant="caption"
          color="muted"
        >
          {prop?.type}{' '}
          {prop?.overUnder}{' '}
          {prop?.line}
        </Text>
      </View>
      <View style={styles.compactRight}>
        <View
          style={[
            styles.compactHitRate,
            {
              backgroundColor:
                `${hitRateColor}20`,
            },
          ]}
        >
          <Text
            style={[
              styles.compactHitRateText,
              { color: hitRateColor },
            ]}
          >
            {hitRate}%
          </Text>
        </View>
        {onAddToParlay && (
          <TouchableOpacity
            onPress={(e) => {
              e.stopPropagation?.();
              onAddToParlay();
            }}
            hitSlop={{
              top: 6,
              bottom: 6,
              left: 6,
              right: 6,
            }}
            style={
              styles.compactAddIcon
            }
          >
            <Ionicons
              name={
                inParlay
                  ? 'checkmark-circle'
                  : 'add-circle-outline'
              }
              size={18}
              color={
                inParlay
                  ? colors.success
                  : colors.primary
              }
            />
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  outer: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    ...shadows.card,
  },
  outerHero: {
    borderRadius:
      borderRadius.xl,
  },
  gradient: {
    padding: spacing.md,
  },
  hotBadge: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor:
      colors.error,
    paddingHorizontal:
      spacing.sm,
    paddingVertical:
      spacing.xxs,
    borderRadius:
      borderRadius.full,
    zIndex: 1,
  },
  hotBadgeText: {
    color: colors.textInverse,
    fontSize: 10,
    fontWeight: '700',
    marginLeft: 4,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom:
      spacing.md,
  },
  playerInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  playerText: {
    flex: 1,
    marginLeft:
      spacing.ms,
  },
  playerName: {
    marginBottom: 2,
  },
  gameTime: {
    marginTop: 2,
  },
  hitRateCircle: {
    marginLeft:
      spacing.md,
  },
  hitRateInner: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 3,
    backgroundColor:
      colors.backgroundSecondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  hitRateValue: {
    fontSize: 20,
    fontWeight: '800',
  },
  hitRateLabel: {
    fontSize: 10,
    color: colors.textMuted,
    marginTop: 2,
  },
  propLine: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:
      'space-between',
    backgroundColor:
      colors.backgroundElevated,
    borderRadius:
      borderRadius.md,
    paddingHorizontal:
      spacing.md,
    paddingVertical:
      spacing.sm,
    marginBottom:
      spacing.md,
  },
  propLeft: {
    flex: 1,
  },
  propType: {
    marginBottom: 2,
  },
  lineRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  overUnder: {
    fontSize: 12,
    fontWeight: '700',
    marginRight:
      spacing.xs,
  },
  lineValue: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.primary,
  },
  propRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  addIconButton: {
    marginRight:
      spacing.xs,
  },
  trendPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor:
      colors.background,
    paddingHorizontal:
      spacing.sm,
    paddingVertical:
      spacing.xs,
    borderRadius:
      borderRadius.full,
  },
  trendText: {
    fontSize: 11,
    fontWeight: '600',
    marginLeft:
      spacing.xs,
  },
  quickStats: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor:
      colors.backgroundSecondary,
    borderRadius:
      borderRadius.md,
    paddingVertical:
      spacing.sm,
    paddingHorizontal:
      spacing.ms,
    marginBottom:
      spacing.sm,
  },
  quickStat: {
    flex: 1,
    alignItems: 'center',
  },
  quickValue: {
    fontSize: 16,
    fontWeight: '700',
    color:
      colors.textSecondary,
  },
  quickDivider: {
    width: 1,
    height: 28,
    backgroundColor:
      colors.border,
    marginHorizontal:
      spacing.sm,
  },
  miniStats: {
    flexDirection: 'row',
    justifyContent:
      'space-between',
    marginBottom:
      spacing.md,
  },
  miniItem: {
    flex: 1,
  },
  miniValue: {
    marginTop: 2,
    fontSize: 14,
    fontWeight: '700',
    color:
      colors.textSecondary,
  },

  compactContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor:
      colors.backgroundSecondary,
    borderRadius:
      borderRadius.md,
    padding: spacing.ms,
    borderWidth: 1,
    borderColor:
      colors.border,
  },
  compactInfo: {
    flex: 1,
    marginLeft:
      spacing.ms,
  },
  compactRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  compactHitRate: {
    paddingHorizontal:
      spacing.sm,
    paddingVertical:
      spacing.xs,
    borderRadius:
      borderRadius.sm,
  },
  compactHitRateText: {
    fontSize: 14,
    fontWeight: '700',
  },
  compactAddIcon: {
    marginLeft:
      spacing.xs,
  },
});

export default TrendingCard; 