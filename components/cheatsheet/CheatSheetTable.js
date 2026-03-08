import React from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import PropRow from './PropRow';
import {
  Text,
  SkeletonLoader,
  EmptyState,
} from '../common';
import {
  colors,
  spacing,
  borderRadius,
} from '../../theme';

const CheatSheetTable = ({
  data = [],
  loading = false,
  refreshing = false,
  onRefresh,
  onItemPress,
  onAddToParlay,
  sortBy = 'hitRate',
  sortOrder = 'desc',
  onSort,
  showRank = true,
  showHeader = true,
  compact = false,
  emptyTitle = 'No Props Available',
  emptyDescription = "Check back later for today's picks",
  maxItems,
  style,
  ...props
}) => {
  const displayData = maxItems
    ? data.slice(0, maxItems)
    : data;

  const sortColumns = [
    { id: 'hitRate', label: 'HIT %', icon: 'trending-up' },
    {
      id: 'differential',
      label: 'DIFF',
      icon: 'swap-vertical',
    },
    {
      id: 'average',
      label: 'AVG',
      icon: 'stats-chart',
    },
  ];

  const handleSort = (columnId) => {
    if (onSort) {
      const newOrder =
        sortBy === columnId &&
        sortOrder === 'desc'
          ? 'asc'
          : 'desc';
      onSort(columnId, newOrder);
    }
  };

  const renderHeader = () => {
    if (!showHeader) return null;

    return (
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          {showRank && (
            <Text
              variant="micro"
              color="muted"
              style={styles.headerRank}
            >
              #
            </Text>
          )}
          <Text
            variant="micro"
            color="muted"
            style={styles.headerPlayer}
          >
            PLAYER
          </Text>
        </View>

        <View style={styles.headerRight}>
          {sortColumns.map(
            (column) => (
              <TouchableOpacity
                key={column.id}
                onPress={() =>
                  handleSort(column.id)
                }
                style={
                  styles.sortColumn
                }
                activeOpacity={0.7}
              >
                <Text
                  variant="micro"
                  style={[
                    styles.sortLabel,
                    sortBy ===
                      column.id &&
                      styles.sortLabelActive,
                  ]}
                >
                  {column.label}
                </Text>
                {sortBy ===
                  column.id && (
                  <Ionicons
                    name={
                      sortOrder ===
                      'desc'
                        ? 'arrow-down'
                        : 'arrow-up'
                    }
                    size={12}
                    color={colors.primary}
                    style={
                      styles.sortIcon
                    }
                  />
                )}
              </TouchableOpacity>
            )
          )}
        </View>
      </View>
    );
  };

  const renderItem = ({
    item,
    index,
  }) => (
    <PropRow
      player={item.player}
      prop={item.prop}
      hitRate={
        item.hitRate ||
        item.stats?.l10?.percentage
      }
      differential={
        item.differential ||
        item.stats?.differential
      }
      average={
        item.average ||
        item.stats?.average
      }
      trend={item.trend}
      rank={
        showRank ? index + 1 : undefined
      }
      onPress={() =>
        onItemPress?.(item)
      }
      onAddToParlay={() =>
        onAddToParlay?.(item)
      }
      showRank={showRank}
      showDifferential
      showAverage={false}
      compact={compact}
      style={styles.row}
    />
  );

  const renderSkeleton = () => (
    <View
      style={styles.skeletonContainer}
    >
      {renderHeader()}
      {[...Array(5)].map((_, i) => (
        <View
          key={i}
          style={styles.skeletonRow}
        >
          <SkeletonLoader
            variant="circle"
            size={40}
          />
          <View
            style={styles.skeletonContent}
          >
            <SkeletonLoader
              width="60%"
              height={14}
              style={styles.skeletonName}
            />
            <SkeletonLoader
              width="40%"
              height={10}
            />
          </View>
          <SkeletonLoader
            width={60}
            height={24}
            style={styles.skeletonBadge}
          />
        </View>
      ))}
    </View>
  );

  const renderEmpty = () => {
    if (loading) return null;
    return (
      <EmptyState
        variant="noData"
        title={emptyTitle}
        description={
          emptyDescription
        }
        icon="clipboard-outline"
        style={styles.emptyState}
      />
    );
  };

  if (loading && data.length === 0) {
    return renderSkeleton();
  }

  return (
    <View
      style={[styles.container, style]}
      {...props}
    >
      <FlatList
        data={displayData}
        renderItem={renderItem}
        keyExtractor={(item, index) =>
          item.id?.toString() ||
          index.toString()
        }
        ListHeaderComponent={
          renderHeader
        }
        ListEmptyComponent={
          renderEmpty
        }
        showsVerticalScrollIndicator={
          false
        }
        contentContainerStyle={[
          styles.content,
          displayData.length ===
            0 &&
            styles.emptyContent,
        ]}
        refreshControl={
          onRefresh ? (
            <RefreshControl
              refreshing={
                refreshing
              }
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
      />
    </View>
  );
};

export default CheatSheetTable;

const styles = StyleSheet.create({
  container: {},
  content: {
    paddingBottom:
      spacing.sm,
  },
  emptyContent: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:
      'space-between',
    paddingVertical:
      spacing.xs,
    paddingHorizontal:
      spacing.sm,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerRank: {
    width: 24,
    textAlign: 'center',
  },
  headerPlayer: {
    marginLeft:
      spacing.xs,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sortColumn: {
    marginLeft:
      spacing.sm,
    alignItems: 'flex-end',
  },
  sortLabel: {
    color:
      colors.textMuted,
  },
  sortLabelActive: {
    color: colors.primary,
  },
  sortIcon: {
    marginTop: 2,
  },
  row: {
    marginBottom:
      spacing.xs,
  },
  skeletonContainer: {
    padding: spacing.sm,
  },
  skeletonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom:
      spacing.sm,
  },
  skeletonContent: {
    flex: 1,
    marginLeft:
      spacing.sm,
  },
  skeletonName: {
    marginBottom: 4,
  },
  skeletonBadge: {
    marginLeft:
      spacing.sm,
  },
  emptyState: {
    paddingVertical:
      spacing.xl,
  },
}); 