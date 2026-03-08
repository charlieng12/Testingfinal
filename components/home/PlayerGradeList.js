import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from '../common';
import PlayerGradeCard from './PlayerGradeCard';
import { spacing, colors } from '../../theme';

const PlayerGradeList = ({
  items = [],
  onCardPress,
  style,
  emptyMessage = 'No edges available for this sport today.',
}) => {
  if (!items || items.length === 0) {
    return (
      <View style={[styles.emptyContainer, style]}>
        <Text variant="body" color="muted" align="center">
          {emptyMessage}
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, style]}>
      {items.map((item) => (
        <PlayerGradeCard
          key={item.id}
          player={item.player}
          prop={item.prop}
          game={item.game}
          sportLabel={item.sportLabel || item.sportId?.toUpperCase()}
          tagLabel={item.tagLabel}
          grade={item.grade}
          hitRateL10={item.hitRateL10}
          edgePercent={item.edgePercent}
          onPress={onCardPress ? () => onCardPress(item) : undefined}
        />
      ))}
    </View>
  );
};

export default PlayerGradeList;

const styles = StyleSheet.create({
  container: {
    paddingBottom: spacing.lg,
  },
  emptyContainer: {
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.md,
    borderRadius: 16,
    backgroundColor: colors.backgroundSecondary,
  },
}); 