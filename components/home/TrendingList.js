import React, {
  useCallback,
} from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  RefreshControl,
  Alert,
} from 'react-native';
import TrendingCard, {
  TrendingCardCompact,
} from './TrendingCard';
import {
  SkeletonLoader,
  EmptyState,
} from '../common';
import { colors, spacing } from '../../theme';
import { useParlay } from '../../hooks';

const TrendingList = ({
  data = [],
  loading = false,
  refreshing = false,
  onRefresh,
  onItemPress,
  variant = 'default', // 'default' | 'compact'
  horizontal = false,
  showsScrollIndicator = false,
  ListHeaderComponent,
  ListFooterComponent,
  emptyTitle = 'No Trending Props',
  emptyDescription = 'Check back later for trending props',
  style,
  contentContainerStyle,
  ...props
}) => {
  const {
    addPick,
    maxPicks,
    isInParlay,
    totalPicks,
  } = useParlay();

  const getPickId = (item) =>
    item.id ||
    `${item.player?.id || item.playerId ||
      'player'}_${item.prop?.type || ''}_${
      item.prop?.line || ''
    }_${item.prop?.overUnder || ''}`;

  const handleAddToParlay =
    useCallback(
      (item) => {
        const pickId = getPickId(
          item
        );
        if (isInParlay(pickId)) {
          Alert.alert(
            'Already in Slip',
            'This prop is already in your parlay.'
          );
          return;
        }
        if (totalPicks >= maxPicks) {
          Alert.alert(
            'Parlay Full',
            `Maximum ${maxPicks} picks allowed.`
          );
          return;
        }

        const player = {
          id:
            item.player?.id ||
            item.playerId,
          name:
            item.player?.name ||
            'Unknown',
          team:
            item.player?.team || '',
          image:
            item.player?.image ||
            null,
        };

        const prop = {
          type: item.prop?.type,
          overUnder:
            item.prop?.overUnder ||
            'Over',
          line: item.prop?.line,
          odds: item.prop?.odds,
        };

        const hitRate =
          item.hitRate ||
          item.stats?.l10?.percentage ||
          0;

        const pick = {
          id: pickId,
          player,
          prop,
          hitRate,
          stats: {
            l10: {
              percentage:
                hitRate,
            },
          },
          game: item.game,
        };

        addPick(pick);
      },
      [addPick, isInParlay, maxPicks, totalPicks]
    );

  const renderItem = ({ item, index }) => {
    const pickId = getPickId(item);
    const inParlay =
      isInParlay(pickId);

    if (variant === 'compact') {
      return (
        <TrendingCardCompact
          player={item.player}
          prop={item.prop}
          hitRate={
            item.stats?.l10
              ?.percentage ||
            item.hitRate
          }
          onPress={() =>
            onItemPress?.(item)
          }
          onAddToParlay={() =>
            handleAddToParlay(item)
          }
          inParlay={inParlay}
          style={[
            styles.compactItem,
            !horizontal &&
              index <
                data.length - 1 &&
              styles.itemMargin,
            horizontal &&
              styles.horizontalItem,
          ]}
        />
      );
    }

    return (
      <TrendingCard
        player={item.player}
        prop={item.prop}
        game={item.game}
        hitRate={item.hitRate}
        stats={item.stats}
        onPress={() =>
          onItemPress?.(item)
        }
        onAddToParlay={() =>
          handleAddToParlay(item)
        }
        inParlay={inParlay}
        style={[
          styles.item,
          !horizontal &&
            index <
              data.length - 1 &&
            styles.itemMargin,
          horizontal &&
            styles.horizontalItem,
        ]}
      />
    );
  };

  const renderSkeleton = () => {
    const skeletonCount = horizontal
      ? 3
      : 4;

    return (
      <View
        style={
          horizontal
            ? styles.horizontalSkeletons
            : styles.skeletons
        }
      >
        {[...Array(skeletonCount)].map(
          (_, index) => (
            <SkeletonLoader
              key={index}
              width={
                horizontal ? 320 : '100%'
              }
              height={horizontal ? 180 : 160}
              borderRadius={
                borderRadius?.lg ||
                16
              }
              style={[
                horizontal
                  ? styles.horizontalSkeleton
                  : styles.skeleton,
                index <
                  skeletonCount - 1 &&
                  styles.itemMargin,
              ]}
            />
          )
        )}
      </View>
    );
  };

  const renderEmpty = () => {
    if (loading) return null;

    return (
      <EmptyState
        variant="noData"
        title={emptyTitle}
        description={
          emptyDescription
        }
        icon="trending-up-outline"
      />
    );
  };

  if (loading && data.length === 0) {
    return renderSkeleton();
  }

  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      keyExtractor={(item, index) =>
        item.id?.toString() ||
        index.toString()
      }
      horizontal={horizontal}
      showsHorizontalScrollIndicator={
        showsScrollIndicator
      }
      showsVerticalScrollIndicator={
        showsScrollIndicator
      }
      contentContainerStyle={[
        styles.content,
        horizontal &&
          styles.horizontalContent,
        data.length === 0 &&
          styles.emptyContent,
        contentContainerStyle,
      ]}
      ListHeaderComponent={
        ListHeaderComponent
      }
      ListFooterComponent={
        ListFooterComponent
      }
      ListEmptyComponent={
        renderEmpty
      }
      refreshControl={
        onRefresh ? (
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={
              colors.primary
            }
            colors={[
              colors.primary,
            ]}
          />
        ) : undefined
      }
      style={style}
      {...props}
    />
  );
};

const styles = StyleSheet.create({
  content: {
    paddingVertical:
      spacing.sm,
  },
  horizontalContent: {
    paddingHorizontal:
      spacing.md,
  },
  emptyContent: {
    flex: 1,
  },
  item: {
    marginHorizontal:
      spacing.md,
  },
  compactItem: {
    marginHorizontal:
      spacing.md,
  },
  itemMargin: {
    marginBottom:
      spacing.md,
  },
  horizontalItem: {
    width: 320,
    marginRight:
      spacing.md,
    marginBottom: 0,
  },
  skeletons: {
    padding: spacing.md,
  },
  horizontalSkeletons: {
    flexDirection: 'row',
    paddingHorizontal:
      spacing.md,
  },
  skeleton: {
    marginBottom:
      spacing.md,
  },
  horizontalSkeleton: {
    width: 320,
    marginRight:
      spacing.md,
  },
});

export default TrendingList; 