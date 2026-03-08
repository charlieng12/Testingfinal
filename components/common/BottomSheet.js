import React, { useEffect, useRef } from 'react';
import {
  View,
  Modal,
  StyleSheet,
  TouchableWithoutFeedback,
  Animated,
  PanResponder,
  Dimensions,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import Text from './Text';
import { colors, spacing, borderRadius, shadows } from '../../theme';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const DEFAULT_HEIGHT = SCREEN_HEIGHT * 0.5;
const MAX_HEIGHT = SCREEN_HEIGHT * 0.9;

const BottomSheet = ({
  visible = false,
  onClose,
  title,
  subtitle,
  children,
  height = DEFAULT_HEIGHT,
  maxHeight = MAX_HEIGHT,
  showHandle = true,
  showHeader = true,
  showCloseButton = true,
  closeOnBackdrop = true,
  closeOnDrag = true,
  dragThreshold = 100,
  blurBackdrop = false,
  backgroundColor = colors.backgroundSecondary,
  style,
  contentStyle,
  ...props
}) => {
  // Animation values
  const translateY = useRef(new Animated.Value(SCREEN_HEIGHT)).current;
  const backdropOpacity = useRef(new Animated.Value(0)).current;
  
  // Calculate actual height (limited by maxHeight)
  const sheetHeight = Math.min(height, maxHeight);

  // Handle visibility changes
  useEffect(() => {
    if (visible) {
      openSheet();
    } else {
      closeSheet();
    }
  }, [visible]);

  // Open animation
  const openSheet = () => {
    Animated.parallel([
      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
        tension: 65,
        friction: 11,
      }),
      Animated.timing(backdropOpacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  };

  // Close animation
  const closeSheet = () => {
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: SCREEN_HEIGHT,
        duration: 250,
        useNativeDriver: true,
      }),
      Animated.timing(backdropOpacity, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  };

  // Handle close with callback
  const handleClose = () => {
    closeSheet();
    // Delay callback to allow animation to complete
    setTimeout(() => {
      onClose?.();
    }, 250);
  };

  // Pan responder for drag gesture
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => closeOnDrag,
      onMoveShouldSetPanResponder: (_, gestureState) => {
        // Only respond to downward gestures
        return closeOnDrag && gestureState.dy > 0;
      },
      onPanResponderMove: (_, gestureState) => {
        if (gestureState.dy > 0) {
          translateY.setValue(gestureState.dy);
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dy > dragThreshold || gestureState.vy > 0.5) {
          // Close if dragged past threshold or with velocity
          handleClose();
        } else {
          // Snap back to open position
          Animated.spring(translateY, {
            toValue: 0,
            useNativeDriver: true,
            tension: 65,
            friction: 11,
          }).start();
        }
      },
    })
  ).current;

  // Render handle indicator
  const renderHandle = () => {
    if (!showHandle) return null;

    return (
      <View style={styles.handleContainer} {...panResponder.panHandlers}>
        <View style={styles.handle} />
      </View>
    );
  };

  // Render header
  const renderHeader = () => {
    if (!showHeader && !title) return null;

    return (
      <View style={styles.header}>
        <View style={styles.headerText}>
          {title && (
            <Text variant="h3" numberOfLines={1}>
              {title}
            </Text>
          )}
          {subtitle && (
            <Text variant="caption" color="muted" numberOfLines={1}>
              {subtitle}
            </Text>
          )}
        </View>
        
        {showCloseButton && (
          <TouchableOpacity
            onPress={handleClose}
            style={styles.closeButton}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons
              name="close"
              size={24}
              color={colors.textSecondary}
            />
          </TouchableOpacity>
        )}
      </View>
    );
  };

  // Render backdrop
  const renderBackdrop = () => {
    const BackdropComponent = blurBackdrop ? BlurView : Animated.View;
    const backdropProps = blurBackdrop
      ? { intensity: 20, tint: 'dark' }
      : {};

    return (
      <TouchableWithoutFeedback
        onPress={closeOnBackdrop ? handleClose : undefined}
      >
        <Animated.View
          style={[
            styles.backdrop,
            {
              opacity: backdropOpacity,
            },
          ]}
        >
          {blurBackdrop && (
            <BlurView
              intensity={30}
              tint="dark"
              style={StyleSheet.absoluteFill}
            />
          )}
        </Animated.View>
      </TouchableWithoutFeedback>
    );
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={handleClose}
      {...props}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        {/* Backdrop */}
        {renderBackdrop()}

        {/* Sheet */}
        <Animated.View
          style={[
            styles.sheet,
            {
              height: sheetHeight,
              backgroundColor,
              transform: [{ translateY }],
            },
            shadows.large,
            style,
          ]}
        >
          {/* Handle */}
          {renderHandle()}

          {/* Header */}
          {renderHeader()}

          {/* Content */}
          <View style={[styles.content, contentStyle]}>
            {children}
          </View>
        </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

// Preset bottom sheets
export const ActionSheet = ({
  visible,
  onClose,
  title,
  actions = [],
  cancelLabel = 'Cancel',
  ...props
}) => (
  <BottomSheet
    visible={visible}
    onClose={onClose}
    title={title}
    height="auto"
    showCloseButton={false}
    {...props}
  >
    <View style={styles.actionSheet}>
      {actions.map((action, index) => (
        <TouchableOpacity
          key={index}
          style={[
            styles.actionItem,
            action.destructive && styles.actionDestructive,
          ]}
          onPress={() => {
            action.onPress?.();
            onClose?.();
          }}
        >
          {action.icon && (
            <Ionicons
              name={action.icon}
              size={22}
              color={action.destructive ? colors.error : colors.textPrimary}
              style={styles.actionIcon}
            />
          )}
          <Text
            variant="bodyLarge"
            color={action.destructive ? colors.error : colors.textPrimary}
          >
            {action.label}
          </Text>
        </TouchableOpacity>
      ))}
      
      {/* Cancel Button */}
      <View style={styles.cancelContainer}>
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={onClose}
        >
          <Text variant="bodyLarge" color="muted">
            {cancelLabel}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  </BottomSheet>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.overlay,
  },
  sheet: {
    backgroundColor: colors.backgroundSecondary,
    borderTopLeftRadius: borderRadius.xl,
    borderTopRightRadius: borderRadius.xl,
    overflow: 'hidden',
  },
  handleContainer: {
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.borderLight,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerText: {
    flex: 1,
    marginRight: spacing.md,
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.backgroundElevated,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    padding: spacing.md,
  },
  // Action Sheet styles
  actionSheet: {
    paddingBottom: spacing.md,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  actionDestructive: {
    // Destructive action styling
  },
  actionIcon: {
    marginRight: spacing.ms,
  },
  cancelContainer: {
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  cancelButton: {
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
});

export default BottomSheet; 