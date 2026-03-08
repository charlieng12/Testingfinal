import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import Text from './Text';
import { colors, spacing, layout } from '../../theme';

const Header = ({
  title,
  subtitle,
  showBack = false,
  onBack,
  backIcon = 'chevron-back',
  rightActions = [],
  transparent = false,
  centerTitle = false,
  large = false,
  style,
  titleStyle,
  ...props
}) => {
  const navigation = useNavigation();

  const handleBack = () => {
    if (onBack) onBack();
    else if (navigation.canGoBack()) navigation.goBack();
  };

  const renderBackButton = () => {
    if (!showBack) return <View style={styles.placeholder} />;
    return (
      <TouchableOpacity
        onPress={handleBack}
        style={styles.backButton}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Ionicons name={backIcon} size={24} color={colors.textPrimary} />
      </TouchableOpacity>
    );
  };

  const renderRightActions = () => {
    if (rightActions.length === 0) return <View style={styles.placeholder} />;

    return (
      <View style={styles.rightActions}>
        {rightActions.map((action, index) => (
          <TouchableOpacity
            key={index}
            onPress={action.onPress}
            style={styles.actionButton}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            {action.icon && (
              <Ionicons
                name={action.icon}
                size={22}
                color={action.color || colors.textPrimary}
              />
            )}
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  return (
    <View
      style={[
        styles.container,
        !transparent && styles.containerSolid,
        large && styles.containerLarge,
        style,
      ]}
      {...props}
    >
      <View style={styles.content}>
        {renderBackButton()}
        <View
          style={[
            styles.titleContainer,
            centerTitle && styles.titleCentered,
          ]}
        >
          <Text
            variant={large ? 'h1' : 'h3'}
            numberOfLines={1}
            style={[styles.title, titleStyle]}
          >
            {title}
          </Text>
          {subtitle && (
            <Text variant="caption" color="muted" numberOfLines={1}>
              {subtitle}
            </Text>
          )}
        </View>
        {renderRightActions()}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: layout.screenPaddingHorizontal,
    paddingVertical: spacing.ms,
    minHeight: layout.headerHeight || 56,
    justifyContent: 'center',
  },
  containerSolid: {
    backgroundColor: 'transparent',
  },
  containerLarge: {
    paddingVertical: spacing.md,
    minHeight: (layout.headerHeight || 56) + 20,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholder: {
    width: 40,
  },
  titleContainer: {
    flex: 1,
    marginHorizontal: spacing.sm,
  },
  titleCentered: {
    alignItems: 'center',
  },
  title: {},
  rightActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: spacing.xs,
  },
});

export default Header; 