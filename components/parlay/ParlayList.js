import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import ParlayItem from './ParlayItem';
import EmptyParlay from './EmptyParlay';
import { Text } from '../common';
import { spacing } from '../../theme';

const ParlayList = ({
  picks = [],
  onRemove,
  onItemPress,
  swipeable = true,
  draggable = false,
  showHeader = true,
  emptyMessage,
  onAddPress,
  style,
  ...props
}) => {
  const renderHeader = () => {
    if (!showHeader || picks.length === 0) return null;

    return (
      <View style={styles.header}>
        <Text variant="label" color="muted">
          YOUR SELECTIONS
        </Text>
        <Text variant="caption" color="muted">
          {picks.length} pick{picks.length !== 1 ? 's' : ''}
        </Text>
      </View>
    );
  };

  const renderItem = ({ item, index }) => (
    <ParlayItem
      player={item.player}
      prop={item.prop}
      hitRate={item.hitRate || item.stats?.l10?.percentage}
      game={item.game}
      onRemove={() => onRemove?.(item, index)}
      onPress={() => onItemPress?.(item, index)}
      swipeable={swipeable}
      draggable={draggable}
      index={index}
    />
  );

  const renderEmpty = () => (
    <EmptyParlay
      message={emptyMessage}
      onAddPress={onAddPress}
    />
  );

  return (
    <View style={[styles.container, style]} {...props}>
      {renderHeader()}

      <FlatList
        data={picks}
        renderItem={renderItem}
        keyExtractor={(item, index) => item.id?.toString() || index.toString()}
        ListEmptyComponent={renderEmpty}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          picks.length === 0 && styles.emptyContent,
        ]}
        scrollEnabled={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {},
  content: {
    paddingBottom: spacing.sm,
  },
  emptyContent: {
    flex: 1,
    justifyContent: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
});

export default ParlayList; 