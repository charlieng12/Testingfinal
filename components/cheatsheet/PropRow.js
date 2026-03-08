import React from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Text, Avatar } from '../common';
import {
  colors,
  spacing,
  borderRadius,
} from '../../theme';
import {
  getHitRateColor,
  getHitRateBgColor,
} from '../../utils/hitRateUtils';

const PropRow = ({
  player,
  prop,
  hitRate,
  differential,
  average,
  trend,
  rank,
  onPress,
  onAddToParlay,
  showRank = false,
  showDifferential = true,
  showAverage = false,
  compact = false,
  highlighted = false,
  inParlay = false,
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
    shortLabel: propShortLabel,
    line,
    overUnder = 'Over',
  } = prop || {};

  const hitRateColor =
    getHitRateColor(hitRate);
  const hitRateBgColor =
    getHitRateBgColor(hitRate);

  const getDifferentialColor = () => {
    if (
      differential === undefined ||
      differential === null
    ) {
      return colors.textMuted;
    }
    return differential >= 0
      ? colors.success
      : colors.error;
  };

  const getTrendIcon = () => {
    if (!trend) return null;
    switch (trend) {
      case 'up':
        return {
          name: 'trending-up',
          color: colors.success,
        };
      case 'down':
        return {
          name: 'trending-down',
          color: colors.error,
        };
      default:
        return {
          name: 'remove',
          color: colors.textMuted,
        };
    }
  };

  const trendIcon = getTrendIcon();

  if (compact) {
    return (
      <TouchableOpacity
        activeOpacity={0.75}
        onPress={onPress}
        style={[
          styles.compactContainer,
          highlighted &&
            styles.highlightedRow,
          style,
        ]}
        {...props}
      >
        {showRank && rank && (
          <Text
            variant="caption"
            color="muted"
            style={styles.rank}
          >
            {rank}
          </Text>
        )}

        <View style={styles.compactPlayer}>
          <Avatar
            source={
              playerImage
                ? { uri: playerImage }
                : null
            }
            name={playerName}
            size="small"
          />
          <View
            style={styles.compactPlayerInfo}
          >
            <Text
              variant="bodyMedium"
              numberOfLines={1}
            >
              {playerName
                ?.split(' ')
                .pop()}
            </Text>
            <Text
              variant="micro"
              color="muted"
            >
              {team}
            </Text>
          </View>
        </View>

        <View style={styles.compactProp}>
          <Text
            variant="caption"
            color="muted"
          >
            {propShortLabel ||
              propType}
          </Text>
          <Text
            variant="bodyMedium"
            style={styles.compactLine}
          >
            {overUnder
              ?.charAt(0)}{' '}
            {line}
          </Text>
        </View>

        <View style={styles.compactRight}>
          <View
            style={[
              styles.compactHitRate,
              {
                backgroundColor:
                  hitRateBgColor,
              },
            ]}
          >
            <Text
              style={[
                styles.compactHitRateText,
                {
                  color:
                    hitRateColor,
                },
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
              style={styles.compactAddIcon}
            >
              <Ionicons
                name={
                  inParlay
                    ? 'checkmark-circle'
                    : 'add-circle-outline'
                }
                size={16}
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
  }

  return (
    <TouchableOpacity
      activeOpacity={0.75}
      onPress={onPress}
      style={[
        styles.container,
        highlighted &&
          styles.highlightedRow,
        style,
      ]}
      {...props}
    >
      <View style={styles.playerSection}>
        {showRank && rank && (
          <View style={styles.rankBadge}>
            <Text style={styles.rankText}>
              {rank}
            </Text>
          </View>
        )}

        <Avatar
          source={
            playerImage
              ? { uri: playerImage }
              : null
          }
          name={playerName}
          size="medium"
          showBorder
          borderColor={hitRateColor}
        />

        <View style={styles.playerInfo}>
          <Text
            variant="bodyMedium"
            numberOfLines={1}
          >
            {playerName}
          </Text>
          <View style={styles.playerMeta}>
            <Text
              variant="caption"
              color="muted"
            >
              {team}
            </Text>
            {position && (
              <>
                <View
                  style={styles.dot}
                />
                <Text
                  variant="caption"
                  color="muted"
                >
                  {position}
                </Text>
              </>
            )}
          </View>
        </View>
      </View>

      <View style={styles.propSection}>
        <Text
          variant="caption"
          color="muted"
          style={styles.propType}
        >
          {propType}
        </Text>
        <View style={styles.lineContainer}>
          <Text style={styles.overUnder}>
            {overUnder}
          </Text>
          <Text style={styles.lineValue}>
            {line}
          </Text>
        </View>
      </View>

      <View style={styles.statsSection}>
        <View
          style={[
            styles.hitRateBadge,
            {
              backgroundColor:
                hitRateBgColor,
            },
          ]}
        >
          <Text
            style={[
              styles.hitRateText,
              { color: hitRateColor },
            ]}
          >
            {hitRate}%
          </Text>
        </View>

        {showDifferential &&
          differential !==
            undefined && (
            <View
              style={
                styles.differentialContainer
              }
            >
              <Ionicons
                name={
                  differential >= 0
                    ? 'arrow-up'
                    : 'arrow-down'
                }
                size={12}
                color={
                  getDifferentialColor()
                }
              />
              <Text
                style={[
                  styles.differentialText,
                  {
                    color:
                      getDifferentialColor(),
                  },
                ]}
              >
                {Math.abs(
                  differential
                ).toFixed(1)}
              </Text>
            </View>
          )}

        {showAverage &&
          average !==
            undefined && (
            <Text
              variant="caption"
              color="muted"
              style={styles.average}
            >
              Avg:{' '}
              {average.toFixed(1)}
            </Text>
          )}

        {trendIcon && (
          <Ionicons
            name={trendIcon.name}
            size={16}
            color={trendIcon.color}
            style={styles.trendIcon}
          />
        )}
      </View>

      <View style={styles.actionsSection}>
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
        <Ionicons
          name="chevron-forward"
          size={18}
          color={colors.textMuted}
          style={styles.chevron}
        />
      </View>
    </TouchableOpacity>
  );
};

export default PropRow;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor:
      colors.backgroundSecondary,
    borderRadius:
      borderRadius.lg,
    padding: spacing.ms,
    marginBottom:
      spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  highlightedRow: {
    borderColor: colors.primary,
    backgroundColor:
      colors.backgroundTertiary,
  },
  playerSection: {
    flex: 1.7,
    flexDirection: 'row',
    alignItems: 'center',
  },
  rankBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor:
      colors.backgroundElevated,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight:
      spacing.sm,
  },
  rankText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textMuted,
  },
  playerInfo: {
    flex: 1,
    marginLeft:
      spacing.sm,
  },
  playerMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor:
      colors.textMuted,
    marginHorizontal:
      spacing.xs,
  },
  propSection: {
    flex: 1,
    alignItems: 'center',
  },
  propType: {
    marginBottom: 2,
    textTransform:
      'uppercase',
    fontSize: 10,
    letterSpacing: 0.5,
  },
  lineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  overUnder: {
    fontSize: 10,
    fontWeight: '600',
    color: colors.textMuted,
    marginRight:
      spacing.xxs,
  },
  lineValue: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.primary,
  },
  statsSection: {
    flex: 1,
    alignItems: 'flex-end',
  },
  hitRateBadge: {
    paddingHorizontal:
      spacing.sm,
    paddingVertical:
      spacing.xxs,
    borderRadius:
      borderRadius.sm,
    marginBottom:
      spacing.xxs,
  },
  hitRateText: {
    fontSize: 14,
    fontWeight: '700',
  },
  differentialContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  differentialText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 2,
  },
  average: {
    marginTop:
      spacing.xxs,
  },
  trendIcon: {
    marginTop:
      spacing.xxs,
  },
  actionsSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft:
      spacing.sm,
  },
  addIconButton: {
    padding:
      spacing.xxs,
    marginRight:
      spacing.xs,
  },
  chevron: {
    marginLeft:
      spacing.xs / 2,
  },

  // Compact
  compactContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical:
      spacing.sm,
    paddingHorizontal:
      spacing.ms,
    borderBottomWidth: 1,
    borderBottomColor:
      colors.border,
    backgroundColor:
      colors.backgroundSecondary,
  },
  rank: {
    width: 24,
    textAlign: 'center',
  },
  compactPlayer: {
    flex: 1.6,
    flexDirection: 'row',
    alignItems: 'center',
  },
  compactPlayerInfo: {
    marginLeft:
      spacing.sm,
    flex: 1,
  },
  compactProp: {
    flex: 1,
    alignItems: 'center',
  },
  compactLine: {
    color: colors.primary,
  },
  compactRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  compactHitRate: {
    paddingHorizontal:
      spacing.sm,
    paddingVertical:
      spacing.xxs,
    borderRadius:
      borderRadius.xs,
    minWidth: 50,
    alignItems: 'center',
  },
  compactHitRateText: {
    fontSize: 12,
    fontWeight: '700',
  },
  compactAddIcon: {
    marginLeft:
      spacing.xs,
  },
}); 