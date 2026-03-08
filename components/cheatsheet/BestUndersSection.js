import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import SectionHeader from './SectionHeader';
import PropRow from './PropRow';
import {
  Text,
  GlassCard,
  SkeletonLoader,
  Button,
} from '../common';
import {
  colors,
  spacing,
  borderRadius,
} from '../../theme';
import { LinearGradient } from 'expo-linear-gradient';

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(
    true
  );
}

const BestUndersSection = ({
  data = [],
  loading = false,
  onItemPress,
  onAddToParlay,
  onSeeAll,
  maxItems = 5,
  collapsible = true,
  initialCollapsed = false,
  showTopPick = true,
  style,
  ...props
}) => {
  const [collapsed, setCollapsed] = useState(
    initialCollapsed
  );

  const handleToggle = () => {
    if (collapsible) {
      LayoutAnimation.configureNext(
        LayoutAnimation.Presets.easeInEaseOut
      );
      setCollapsed((prev) => !prev);
    }
  };

  const themeColor = colors.warning;
  const themeBgColor = colors.warningBg;

  const displayData = data.slice(0, maxItems);
  const topPick = data[0];
  const remainingData = showTopPick
    ? displayData.slice(1)
    : displayData;

  if (loading) {
    return (
      <View
        style={[styles.container, style]}
      >
        <SectionHeader
          title="Best Unders"
          icon="trending-down"
          iconColor={themeColor}
          collapsible={false}
        />
        <View
          style={styles.skeletonContainer}
        >
          {[...Array(3)].map((_, i) => (
            <SkeletonLoader.ListItem
              key={i}
              style={styles.skeletonItem}
            />
          ))}
        </View>
      </View>
    );
  }

  if (!data.length) {
    return (
      <View
        style={[styles.container, style]}
      >
        <SectionHeader
          title="Best Unders"
          icon="trending-down"
          iconColor={themeColor}
          count={0}
        />
        <View
          style={styles.emptyContainer}
        >
          <Ionicons
            name="trending-down"
            size={32}
            color={colors.textMuted}
          />
          <Text
            variant="body"
            color="muted"
            style={styles.emptyText}
          >
            No under picks available
            today.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View
      style={[styles.container, style]}
      {...props}
    >
      <SectionHeader
        title="Best Unders"
        subtitle="High hit rate under props"
        icon="trending-down"
        iconColor={themeColor}
        count={data.length}
        collapsible={collapsible}
        collapsed={collapsed}
        onToggle={handleToggle}
      />

      {!collapsed && (
        <View style={styles.content}>
          {showTopPick && topPick && (
            <GlassCard
              style={styles.topPickCard}
              padding={spacing.md}
            >
              <LinearGradient
                colors={[
                  colors
                    .backgroundSecondary,
                  colors.background,
                ]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={
                  StyleSheet.absoluteFill
                }
              />
              <View
                style={styles.topOverlay}
              />

              <View
                style={[
                  styles.topPickBadge,
                  { backgroundColor: themeBgColor },
                ]}
              >
                <Ionicons
                  name="trophy"
                  size={12}
                  color={themeColor}
                />
                <Text
                  style={[
                    styles.topPickBadgeText,
                    { color: themeColor },
                  ]}
                >
                  TOP UNDER
                </Text>
              </View>

              <View
                style={styles.topMainRow}
              >
                <View
                  style={styles.topLeft}
                >
                  <Text
                    variant="h3"
                    numberOfLines={1}
                  >
                    {
                      topPick.player
                        ?.name
                    }
                  </Text>
                  <Text
                    variant="caption"
                    color="muted"
                  >
                    {
                      topPick.player
                        ?.team
                    }{' '}
                    •{' '}
                    {
                      topPick.prop
                        ?.type
                    }
                  </Text>
                  <View
                    style={
                      styles.topLineRow
                    }
                  >
                    <Text
                      style={[
                        styles.topOverUnder,
                        { color: themeColor },
                      ]}
                    >
                      UNDER
                    </Text>
                    <Text
                      style={[
                        styles.topLineValue,
                        { color: themeColor },
                      ]}
                    >
                      {
                        topPick.prop
                          ?.line
                      }
                    </Text>
                  </View>
                </View>

                <View
                  style={styles.topRight}
                >
                  <View
                    style={[
                      styles.topHitBadge,
                      {
                        backgroundColor:
                          themeBgColor,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.topHitValue,
                        { color: themeColor },
                      ]}
                    >
                      {topPick.hitRate ||
                        topPick
                          .stats?.l10
                          ?.percentage}
                      %
                    </Text>
                    <Text
                      style={[
                        styles.topHitLabel,
                        { color: themeColor },
                      ]}
                    >
                      L10 HIT
                    </Text>
                  </View>
                </View>
              </View>

              <View
                style={styles.topStatsRow}
              >
                <View
                  style={styles.topStat}
                >
                  <Text
                    variant="caption"
                    color="muted"
                  >
                    L5
                  </Text>
                  <Text
                    variant="bodyMedium"
                    style={{
                      color:
                        themeColor,
                    }}
                  >
                    {topPick.stats?.l5
                      ?.percentage ||
                      '--'}
                    %
                  </Text>
                </View>
                <View
                  style={
                    styles.topStatDivider
                  }
                />
                <View
                  style={styles.topStat}
                >
                  <Text
                    variant="caption"
                    color="muted"
                  >
                    AVG
                  </Text>
                  <Text
                    variant="bodyMedium"
                  >
                    {topPick.stats
                      ?.average
                      ?.toFixed(1) ||
                      '--'}
                  </Text>
                </View>
                <View
                  style={
                    styles.topStatDivider
                  }
                />
                <View
                  style={styles.topStat}
                >
                  <Text
                    variant="caption"
                    color="muted"
                  >
                    DIFF
                  </Text>
                  <Text
                    variant="bodyMedium"
                    style={{
                      color:
                        themeColor,
                    }}
                  >
                    {topPick.stats
                      ?.differential
                      ?.toFixed(1) ||
                      '--'}
                  </Text>
                </View>
              </View>
            </GlassCard>
          )}

          <View style={styles.propsList}>
            {remainingData.map(
              (item, index) => (
                <PropRow
                  key={
                    item.id ||
                    index
                  }
                  player={
                    item.player
                  }
                  prop={{
                    ...item.prop,
                    overUnder: 'Under',
                  }}
                  hitRate={
                    item.hitRate ||
                    item.stats?.l10
                      ?.percentage
                  }
                  differential={
                    item.stats
                      ?.differential
                  }
                  rank={
                    showTopPick
                      ? index + 2
                      : index + 1
                  }
                  onPress={() =>
                    onItemPress?.(item)
                  }
                  onAddToParlay={() =>
                    onAddToParlay?.(
                      item
                    )
                  }
                  showRank
                  compact
                />
              )
            )}
          </View>

          {data.length > maxItems &&
            onSeeAll && (
              <Button
                title={`See All ${data.length} Unders`}
                variant="ghost"
                size="small"
                icon="arrow-forward"
                iconPosition="right"
                onPress={onSeeAll}
                style={
                  styles.seeAllButton
                }
              />
            )}
        </View>
      )}
    </View>
  );
};

export const PropsToAvoidSection = ({
  data = [],
  loading = false,
  onItemPress,
  maxItems = 3,
  collapsible = true,
  initialCollapsed = true,
  style,
}) => {
  const [collapsed, setCollapsed] = useState(
    initialCollapsed
  );

  const handleToggle = () => {
    if (collapsible) {
      LayoutAnimation.configureNext(
        LayoutAnimation.Presets.easeInEaseOut
      );
      setCollapsed((prev) => !prev);
    }
  };

  if (loading || data.length === 0)
    return null;

  const displayData = data.slice(
    0,
    maxItems
  );

  return (
    <View
      style={[styles.container, style]}
    >
      <SectionHeader
        title="Props to Avoid"
        subtitle="Low confidence picks"
        icon="warning"
        iconColor={colors.error}
        count={data.length}
        collapsible={collapsible}
        collapsed={collapsed}
        onToggle={handleToggle}
      />

      {!collapsed && (
        <View style={styles.avoidContent}>
          {displayData.map(
            (item, index) => (
              <View
                key={
                  item.id ||
                  index
                }
                style={styles.avoidItem}
              >
                <View
                  style={
                    styles.avoidLeft
                  }
                >
                  <Text
                    variant="bodyMedium"
                    numberOfLines={1}
                  >
                    {
                      item.player
                        ?.name
                    }
                  </Text>
                  <Text
                    variant="caption"
                    color="muted"
                  >
                    {
                      item.prop
                        ?.type
                    }{' '}
                    {
                      item.prop
                        ?.overUnder
                    }{' '}
                    {item.prop?.line}
                  </Text>
                </View>
                <View
                  style={
                    styles.avoidRight
                  }
                >
                  <View
                    style={[
                      styles.avoidBadge,
                      {
                        backgroundColor:
                          colors.errorBg,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.avoidBadgeText,
                        {
                          color:
                            colors.error,
                        },
                      ]}
                    >
                      {item.hitRate ||
                        item.stats
                          ?.l10
                          ?.percentage}
                      %
                    </Text>
                  </View>
                  <Text
                    variant="micro"
                    color="error"
                  >
                    AVOID
                  </Text>
                </View>
              </View>
            )
          )}
        </View>
      )}
    </View>
  );
};

export default BestUndersSection;

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.lg,
  },
  content: {},
  topPickCard: {
    marginBottom: spacing.md,
    borderRadius:
      borderRadius.lg,
    overflow: 'hidden',
  },
  topOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor:
      'rgba(15,23,42,0.7)',
  },
  topPickBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal:
      spacing.sm,
    paddingVertical:
      spacing.xxs,
    borderRadius:
      borderRadius.full,
    alignSelf: 'flex-start',
    marginBottom:
      spacing.sm,
  },
  topPickBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    marginLeft: 4,
    letterSpacing: 0.5,
  },
  topMainRow: {
    flexDirection: 'row',
    justifyContent:
      'space-between',
    alignItems: 'flex-start',
    marginBottom:
      spacing.md,
  },
  topLeft: {
    flex: 1,
  },
  topLineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  topOverUnder: {
    fontSize: 11,
    fontWeight: '700',
    marginRight:
      spacing.xs,
  },
  topLineValue: {
    fontSize: 26,
    fontWeight: '800',
  },
  topRight: {
    alignItems: 'flex-end',
  },
  topHitBadge: {
    alignItems: 'center',
    paddingHorizontal:
      spacing.md,
    paddingVertical:
      spacing.sm,
    borderRadius:
      borderRadius.md,
  },
  topHitValue: {
    fontSize: 22,
    fontWeight: '800',
  },
  topHitLabel: {
    fontSize: 10,
    fontWeight: '600',
    marginTop: 2,
  },
  topStatsRow: {
    flexDirection: 'row',
    justifyContent:
      'space-around',
    backgroundColor:
      colors.backgroundElevated,
    borderRadius:
      borderRadius.sm,
    paddingVertical:
      spacing.sm,
  },
  topStat: {
    alignItems: 'center',
  },
  topStatDivider: {
    width: 1,
    height: '100%',
    backgroundColor:
      colors.border,
  },
  propsList: {
    backgroundColor:
      colors.backgroundSecondary,
    borderRadius:
      borderRadius.md,
    overflow: 'hidden',
  },
  seeAllButton: {
    marginTop: spacing.md,
    alignSelf: 'center',
  },
  skeletonContainer: {
    padding: spacing.sm,
  },
  skeletonItem: {
    marginBottom:
      spacing.sm,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical:
      spacing.xl,
    backgroundColor:
      colors.backgroundSecondary,
    borderRadius:
      borderRadius.md,
  },
  emptyText: {
    marginTop: spacing.sm,
  },
  avoidContent: {
    backgroundColor:
      colors.backgroundSecondary,
    borderRadius:
      borderRadius.md,
    padding: spacing.sm,
  },
  avoidItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:
      'space-between',
    paddingVertical:
      spacing.sm,
    paddingHorizontal:
      spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor:
      colors.border,
  },
  avoidLeft: {
    flex: 1,
  },
  avoidRight: {
    alignItems: 'flex-end',
  },
  avoidBadge: {
    paddingHorizontal:
      spacing.sm,
    paddingVertical:
      spacing.xxs,
    borderRadius:
      borderRadius.xs,
    marginBottom: 2,
  },
  avoidBadgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
}); 