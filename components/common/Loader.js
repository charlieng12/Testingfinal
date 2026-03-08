import React from 'react';
import { View, ActivityIndicator, StyleSheet, Modal } from 'react-native';
import Text from './Text';
import { colors, spacing } from '../../theme';

const Loader = ({
  size = 'large',
  color = colors.primary,
  fullScreen = false,
  message,
  style,
  ...props
}) => {
  const renderLoader = () => (
    <View style={[styles.container, style]}>
      <ActivityIndicator size={size} color={color} {...props} />
      {message && (
        <Text variant="body" color="secondary" style={styles.message}>
          {message}
        </Text>
      )}
    </View>
  );

  if (fullScreen) {
    return (
      <Modal transparent visible animationType="fade">
        <View style={styles.overlay}>
          <View style={styles.loaderBox}>
            <ActivityIndicator size="large" color={color} {...props} />
            {message && (
              <Text variant="body" color="secondary" style={styles.message}>
                {message}
              </Text>
            )}
          </View>
        </View>
      </Modal>
    );
  }

  return renderLoader();
};

export const InlineLoader = ({
  size = 'small',
  color = colors.textPrimary,
  style,
}) => (
  <ActivityIndicator size={size} color={color} style={style} />
);

export const PageLoader = ({
  message = 'Loading...',
  color = colors.primary,
}) => (
  <View style={styles.pageLoader}>
    <ActivityIndicator size="large" color={color} />
    <Text variant="body" color="muted" style={styles.message}>
      {message}
    </Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.md,
  },
  overlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loaderBox: {
    backgroundColor: colors.backgroundSecondary,
    borderRadius: 16,
    padding: spacing.xl,
    alignItems: 'center',
    minWidth: 120,
  },
  message: {
    marginTop: spacing.md,
    textAlign: 'center',
  },
  pageLoader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
});

export default Loader; 