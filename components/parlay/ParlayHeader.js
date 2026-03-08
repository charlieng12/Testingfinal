import React, { useEffect, useRef } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../common';
import { colors, spacing, borderRadius } from '../../theme';

const ParlayHeader = ({
  pickCount = 0,
  maxPicks = 10,
  onClearAll,
  onSave,
  onShare,
  showActions = true,
  style,
  ...props
}) => {
  const bounceAnim = useRef(new Animated.Value(1)).current;
  const prevCount = useRef(pickCount);

  useEffect(() => {
    if (pickCount !== prevCount.current) {
      Animated.sequence([
        Animated.timing(bounceAnim, {
          toValue: 1.12,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.spring(bounceAnim, {
          toValue: 1,
          friction: 3,
          useNativeDriver: true,
        }),
      ]).start();
      prevCount.current = pickCount;
    }
  }, [pickCount, bounceAnim]);

  const hasMinPicks = pickCount >= 2;

  return (
    <View style={[styles.container, style]} {...props}>
      <View style={styles.leftSection}>
        <View style={styles.titleRow}>
          <Ionicons
            name="layers"
            size={22}
            color={colors.secondary}
          />
          <Text variant="h3" style={styles.title}>
            Bet Slip
          </Text>
        </View>

        <Animated.View
          style={[
            styles.countBadge,
            pickCount > 0 && styles.countBadgeActive,
            { transform: [{ scale: bounceAnim }] },
          ]}
        >
          <Text
            style={[
              styles.countText,
              pickCount > 0 && styles.countTextActive,
            ]}
          >
            {pickCount} / {maxPicks} picks
          </Text>
        </Animated.View>
      </View>

      {showActions && (
        <View style={styles.rightSection}>
          {pickCount > 0 && (
            <TouchableOpacity
              onPress={onClearAll}
              style={styles.actionButton}
            >
              <Ionicons
                name="trash-outline"
                size={20}
                color={colors.error}
              />
            </TouchableOpacity>
          )}
          {onSave && hasMinPicks && (
            <TouchableOpacity onPress={onSave} style={styles.actionButton}>
              <Ionicons
                name="bookmark-outline"
                size={20}
                color={colors.textSecondary}
              />
            </TouchableOpacity>
          )}
          {onShare && hasMinPicks && (
            <TouchableOpacity onPress={onShare} style={styles.actionButton}>
              <Ionicons
                name="share-social-outline"
                size={20}
                color={colors.textSecondary}
              />
            </TouchableOpacity>
          )}
        </View>
      )}
    </View>
  );
};

export default ParlayHeader;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
  },
  leftSection: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  title: {
    marginLeft: spacing.sm,
  },
  countBadge: {
    backgroundColor: 'rgba(15,23,42,0.75)',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: borderRadius.full,
    alignSelf: 'flex-start',
  },
  countBadgeActive: {
    backgroundColor: colors.primary + '33',
  },
  countText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textMuted,
  },
  countTextActive: {
    color: colors.textSecondary,
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(10,8,21,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: spacing.xs,
  },
}); 