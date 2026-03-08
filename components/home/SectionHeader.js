import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Text, Badge } from '../common';
import { colors, spacing, borderRadius } from '../../theme';

const SectionHeader = ({
  title,
  subtitle,
  icon,
  iconColor = colors.primary,
  count,
  showSeeAll = true,
  seeAllText = 'See all',
  onSeeAll,
  rightComponent,
  style,
  ...props
}) => {
  return (
    <View style={[styles.container, style]} {...props}>
      <View style={styles.leftContent}>
        {icon && (
          <View
            style={[
              styles.iconContainer,
              { backgroundColor: `${iconColor}22` },
            ]}
          >
            <Ionicons name={icon} size={18} color={iconColor} />
          </View>
        )}
        <View style={styles.titleContainer}>
          <View style={styles.titleRow}>
            <Text variant="h3" style={styles.title}>
              {title}
            </Text>
            {count !== undefined && (
              <Badge
                label={count.toString()}
                variant="primary"
                size="small"
                style={styles.countBadge}
              />
            )}
          </View>
          {subtitle && (
            <Text variant="caption" color="muted" style={styles.subtitle}>
              {subtitle}
            </Text>
          )}
        </View>
      </View>

      <View style={styles.rightContent}>
        {rightComponent}

        {showSeeAll && onSeeAll && (
          <TouchableOpacity
            onPress={onSeeAll}
            style={styles.seeAllButton}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Text variant="bodyMedium" color={colors.primary}>
              {seeAllText}
            </Text>
            <Ionicons
              name="chevron-forward"
              size={16}
              color={colors.primary}
              style={styles.chevron}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default SectionHeader;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    marginBottom: spacing.sm,
  },
  leftContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  titleContainer: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {},
  countBadge: {
    marginLeft: spacing.sm,
  },
  subtitle: {
    marginTop: 2,
  },
  rightContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.xs,
    paddingLeft: spacing.sm,
  },
  chevron: {
    marginLeft: 2,
  },
}); 