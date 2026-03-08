import React from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Text } from '../common';
import { colors, spacing, borderRadius } from '../../theme';

const DEFAULT_TABS = [
  { id: 'latest', label: 'Latest' },
  { id: 'following', label: 'Following' },
  { id: 'topnews', label: 'Top News' },
  { id: 'champions', label: 'Champions' },
];

const HomeCategoryTabs = ({
  tabs = DEFAULT_TABS,
  selectedId = 'latest',
  onSelect,
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {tabs.map((tab) => {
          const active = tab.id === selectedId;
          return (
            <TouchableOpacity
              key={tab.id}
              activeOpacity={0.85}
              onPress={() => onSelect?.(tab.id)}
              style={[
                styles.chip,
                active && styles.chipActive,
              ]}
            >
              <Text
                variant="bodyMedium"
                style={{
                  color: active ? colors.textInverse : colors.textSecondary,
                  fontSize: 14,
                }}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default HomeCategoryTabs;

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.sm,
  },
  content: {
    paddingHorizontal: spacing.sm,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    backgroundColor: colors.backgroundElevated,
    marginRight: spacing.sm,
  },
  chipActive: {
    backgroundColor: colors.primary,
  },
}); 