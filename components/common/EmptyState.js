import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Text from './Text';
import Button from './Button';
import { colors, spacing } from '../../theme';

const EmptyState = ({
  variant = 'default',
  icon,
  iconColor,
  image,
  title,
  description,
  actionLabel,
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
  style,
  ...props
}) => {
  const getVariantConfig = () => {
    switch (variant) {
      case 'noResults':
        return {
          icon: 'search-outline',
          iconColor: colors.textMuted,
          title: 'No Results Found',
          description: 'Try adjusting your search or filters.',
        };
      case 'noData':
        return {
          icon: 'folder-open-outline',
          iconColor: colors.textMuted,
          title: 'No Data Available',
          description: 'Check back later for updates.',
        };
      case 'error':
        return {
          icon: 'alert-circle-outline',
          iconColor: colors.error,
          title: 'Something Went Wrong',
          description: 'Please try again later.',
        };
      case 'offline':
        return {
          icon: 'cloud-offline-outline',
          iconColor: colors.warning,
          title: "You're Offline",
          description: 'Check your internet connection.',
        };
      case 'empty':
        return {
          icon: 'albums-outline',
          iconColor: colors.textMuted,
          title: 'Nothing Here Yet',
          description: 'Start by adding some items.',
        };
      case 'noFavorites':
        return {
          icon: 'heart-outline',
          iconColor: colors.error,
          title: 'No Favorites Yet',
          description: 'Save your favorite players and props here.',
        };
      case 'noParlays':
        return {
          icon: 'layers-outline',
          iconColor: colors.primary,
          title: 'No Parlays Yet',
          description: 'Build your first parlay by adding props.',
        };
      case 'default':
      default:
        return {
          icon: 'information-circle-outline',
          iconColor: colors.textMuted,
          title: 'Nothing to Show',
          description: '',
        };
    }
  };

  const config = getVariantConfig();

  return (
    <View style={[styles.container, style]} {...props}>
      {image ? (
        <Image source={image} style={styles.image} resizeMode="contain" />
      ) : (
        <View style={styles.iconContainer}>
          <Ionicons
            name={icon || config.icon}
            size={64}
            color={iconColor || config.iconColor}
          />
        </View>
      )}

      <Text variant="h2" align="center" style={styles.title}>
        {title || config.title}
      </Text>

      {(description || config.description) && (
        <Text
          variant="body"
          color="muted"
          align="center"
          style={styles.description}
        >
          {description || config.description}
        </Text>
      )}

      {(actionLabel || secondaryActionLabel) && (
        <View style={styles.actions}>
          {actionLabel && (
            <Button
              title={actionLabel}
              onPress={onAction}
              variant="primary"
              style={styles.actionButton}
            />
          )}
          {secondaryActionLabel && (
            <Button
              title={secondaryActionLabel}
              onPress={onSecondaryAction}
              variant="ghost"
              style={styles.secondaryButton}
            />
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.backgroundElevated,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  image: {
    width: 150,
    height: 150,
    marginBottom: spacing.lg,
  },
  title: {
    marginBottom: spacing.sm,
  },
  description: {
    maxWidth: 280,
    lineHeight: 22,
  },
  actions: {
    marginTop: spacing.lg,
    alignItems: 'center',
  },
  actionButton: {
    minWidth: 160,
  },
  secondaryButton: {
    marginTop: spacing.sm,
  },
});

export default EmptyState; 