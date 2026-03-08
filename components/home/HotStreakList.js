import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import HotStreakCard /* , { HotStreakCardExpanded } */ from './HotStreakCard';
import { SkeletonLoader, Text } from '../common';
import { colors, spacing, borderRadius } from '../../theme';

const HotStreakList = ({
  data = [],
  loading = false,
  onItemPress,
  variant = 'default', 
  cardSize = 'medium',
  showEmptyState = true,
  emptyMessage = 'No hot streaks right now',
  style,
  ...props
}) => {
  const renderItem = ({ item, index }) => {
    if (variant === 'expanded') {
      // If you have an expanded version, use it here; for now use same card.
      return (
        <HotStreakCard
          player={item.player}
          streakCount={item.streakCount}
          propType={item.propType}
          line={item.line}
          hitRate={item.hitRate}
          onPress={() => onItemPress?.(item)}
          size="large"
          style={[
            styles.expandedItem,
            index === data.length - 1 && styles.lastItem,
          ]}
        />
      );
    }

    return (
      <HotStreakCard
        player={item.player}
        streakCount={item.streakCount}
        propType={item.propType}
        line={item.line}
        hitRate={item.hitRate}
        onPress={() => onItemPress?.(item)}
        size={cardSize}
        style={[
          styles.item,
          index === data.length - 1 && styles.lastItem,
        ]}
      />
    );
  };

  const renderSkeleton = () => (
    <View style={styles.skeletonContainer}>
      {[...Array(4)].map((_, index) => (
        <View key={index} style={styles.skeletonItem}>
          <SkeletonLoader
            width={150}
            height={180}
            borderRadius={borderRadius.lg}
          />
        </View>
      ))}
    </View>
  );

  const renderEmpty = () => {
    if (loading || !showEmptyState) return null;

    return (
      <View style={styles.emptyContainer}>
        <Text variant="body" color="muted" align="center">
          {emptyMessage}
        </Text>
      </View>
    );
  };

  if (loading && data.length === 0) {
    return renderSkeleton();
  }

  if (data.length === 0 && showEmptyState) {
    return renderEmpty();
  }

  return (
    <View style={[styles.container, style]}>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item, index) => item.id?.toString() || index.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.content}
        {...props}
      />

      <LinearGradient
        colors={[colors.background, 'transparent']}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={styles.fadeLeft}
        pointerEvents="none"
      />

      <LinearGradient
        colors={['transparent', colors.background]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={styles.fadeRight}
        pointerEvents="none"
      />
    </View>
  );
};

export const HotStreakListVertical = ({
  data = [],
  loading = false,
  onItemPress,
  style,
  ...props
}) => {
  const renderItem = ({ item, index }) => (
    <HotStreakCard
      player={item.player}
      streakCount={item.streakCount}
      propType={item.propType}
      line={item.line}
      hitRate={item.hitRate}
      onPress={() => onItemPress?.(item)}
      size="large"
      style={[
        styles.verticalItem,
        index < data.length - 1 && styles.verticalItemMargin,
      ]}
    />
  );

  if (loading && data.length === 0) {
    return (
      <View style={styles.verticalSkeletons}>
        {[...Array(3)].map((_, index) => (
          <SkeletonLoader.Card key={index} style={styles.verticalItemMargin} />
        ))}
      </View>
    );
  }

  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      keyExtractor={(item, index) => item.id?.toString() || index.toString()}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[styles.verticalContent, style]}
      {...props}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  content: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  item: {
    marginRight: spacing.ms,
  },
  expandedItem: {
    width: 300,
    marginRight: spacing.md,
  },
  lastItem: {
    marginRight: spacing.md,
  },
  fadeLeft: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: spacing.md,
  },
  fadeRight: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: spacing.md,
  },
  skeletonContainer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  skeletonItem: {
    marginRight: spacing.ms,
  },
  emptyContainer: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  verticalContent: {
    paddingHorizontal: spacing.md,
  },
  verticalItemMargin: {
    marginBottom: spacing.md,
  },
  verticalSkeletons: {
    paddingHorizontal: spacing.md,
  },
});

export default HotStreakList; 