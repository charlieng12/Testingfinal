import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import Text from './Text';
import { colors, spacing, sizes } from '../../theme';

const Avatar = ({
  source,
  name,
  size = 'medium',
  showBorder = false,
  borderColor = colors.primary,
  showOnline = false,
  isOnline = false,
  badge,
  style,
  imageStyle,
  ...props
}) => {
  const getSize = () => {
    switch (size) {
      case 'tiny':
        return 24;
      case 'small':
        return sizes.avatarSmall;
      case 'large':
        return sizes.avatarLarge;
      case 'xlarge':
        return sizes.avatarLarge * 1.4;
      case 'medium':
      default:
        return sizes.avatarMedium;
    }
  };

  const avatarSize = getSize();
  const borderWidth = showBorder ? 2 : 0;

  const getInitials = () => {
    if (!name) return '?';
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  const getFontSize = () => avatarSize * 0.4;

  const renderContent = () => {
    if (source) {
      return (
        <Image
          source={source}
          style={[
            styles.image,
            {
              width: avatarSize - borderWidth * 2,
              height: avatarSize - borderWidth * 2,
              borderRadius: (avatarSize - borderWidth * 2) / 2,
            },
            imageStyle,
          ]}
          resizeMode="cover"
        />
      );
    }

    return (
      <View
        style={[
          styles.initialsContainer,
          {
            width: avatarSize - borderWidth * 2,
            height: avatarSize - borderWidth * 2,
            borderRadius: (avatarSize - borderWidth * 2) / 2,
            backgroundColor: colors.backgroundElevated,
          },
        ]}
      >
        <Text
          style={[
            styles.initials,
            { fontSize: getFontSize() },
          ]}
        >
          {getInitials()}
        </Text>
      </View>
    );
  };

  const renderOnlineIndicator = () => {
    if (!showOnline) return null;

    const indicatorSize = avatarSize * 0.3;

    return (
      <View
        style={[
          styles.onlineIndicator,
          {
            width: indicatorSize,
            height: indicatorSize,
            borderRadius: indicatorSize / 2,
            backgroundColor: isOnline ? colors.success : colors.textDisabled,
            borderWidth: 2,
            borderColor: colors.background,
          },
        ]}
      />
    );
  };

  const renderBadge = () => {
    if (!badge) return null;
    return <View style={styles.badgeContainer}>{badge}</View>;
  };

  return (
    <View
      style={[
        styles.container,
        {
          width: avatarSize,
          height: avatarSize,
          borderRadius: avatarSize / 2,
          borderWidth,
          borderColor: showBorder ? borderColor : 'transparent',
        },
        style,
      ]}
      {...props}
    >
      {renderContent()}
      {renderOnlineIndicator()}
      {renderBadge()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  image: {
    backgroundColor: colors.backgroundElevated,
  },
  initialsContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  initials: {
    color: colors.textPrimary,
    fontWeight: '600',
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 0,
    right: 0,
  },
  badgeContainer: {
    position: 'absolute',
    top: -4,
    right: -4,
  },
});

export default Avatar; 