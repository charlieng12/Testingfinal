import React from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  ScrollView,
} from 'react-native';
import SuggestedParlay from './SuggestedParlay';
import { Text, SkeletonLoader, EmptyState } from '../common';
import { SectionHeader } from '../home';
import { colors, spacing, borderRadius } from '../../theme';

const SuggestedParlayList = ({
  suggestions = [],
  loading = false,
  onUseSuggestion,
  onItemPress,
  onSeeAll,
  variant = 'default', // 'default' | 'horizontal'
  showHeader = true,
  maxItems,
  emptyMessage = 'No suggested parlays available',
  style,
  ...props
}) => {
  const displayData = maxItems
    ? suggestions.slice(0, maxItems)
    : suggestions;

  const renderSkeleton = () => {
    if (variant === 'horizontal') {
      return (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalContent}
        >
          {[...Array(3)].map((_, index) => (
            <SkeletonLoader
              key={index}
              width={180}
              height={160}
              borderRadius={borderRadius.lg}
              style={styles.horizontalSkeleton}
            />
          ))}
        </ScrollView>
      );
    }

    return (
      <View style={styles.skeletonContainer}>
        {[...Array(2)].map((_, index) => (
          <SkeletonLoader.Card
            key={index}
            style={styles.skeletonItem}
          />
        ))}
      </View>
    );
  };

  const renderEmpty = () => {
    if (loading) return null;

    return (
      <EmptyState
        icon="bulb-outline"
        title="No Suggestions Yet"
        description={emptyMessage}
        style={styles.emptyState}
      />
    );
  };

  const renderItem = ({ item }) => (
    <SuggestedParlay
      picks={item.picks}
      combinedHitRate={item.combinedHitRate}
      category={item.category}
      onUse={() => onUseSuggestion?.(item)}
      onPress={() => onItemPress?.(item)}
    />
  );

  if (loading && suggestions.length === 0) {
    return (
      <View style={[styles.container, style]}>
        {showHeader && (
          <SectionHeader
            title="Suggested Parlays"
            icon="bulb"
            iconColor={colors.secondary}
            showSeeAll={false}
          />
        )}
        {renderSkeleton()}
      </View>
    );
  }

  if (variant === 'horizontal') {
    return (
      <View style={[styles.container, style]}>
        {showHeader && (
          <SectionHeader
            title="Suggested Parlays"
            icon="bulb"
            iconColor={colors.secondary}
            count={suggestions.length}
            onSeeAll={onSeeAll}
          />
        )}

        {displayData.length === 0 ? (
          renderEmpty()
        ) : (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalContent}
          >
            {displayData.map((item, index) => (
              <SuggestedParlay
                key={item.id || index}
                picks={item.picks}
                combinedHitRate={item.combinedHitRate}
                category={item.category}
                onUse={() => onUseSuggestion?.(item)}
                style={styles.horizontalItem}
              />
            ))}
          </ScrollView>
        )}
      </View>
    );
  }

  return (
    <View style={[styles.container, style]} {...props}>
      {showHeader && (
        <SectionHeader
          title="Suggested Parlays"
          subtitle="AI-powered recommendations"
          icon="bulb"
          iconColor={colors.secondary}
          count={suggestions.length}
          onSeeAll={
            suggestions.length > (maxItems || 3) ? onSeeAll : undefined
          }
        />
      )}

      <FlatList
        data={displayData}
        renderItem={renderItem}
        keyExtractor={(item, index) =>
          item.id?.toString() || index.toString()
        }
        ListEmptyComponent={renderEmpty}
        scrollEnabled={false}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default SuggestedParlayList;

const styles = StyleSheet.create({
  container: {},
  skeletonContainer: {
    paddingVertical: spacing.sm,
  },
  skeletonItem: {
    marginBottom: spacing.md,
  },
  horizontalSkeleton: {
    marginRight: spacing.md,
  },
  horizontalContent: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  horizontalItem: {
    marginRight: spacing.md,
  },
  emptyState: {
    paddingVertical: spacing.xl,
  },
}); 