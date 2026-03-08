import React, { useState, forwardRef } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Text from './Text';
import { colors, spacing, borderRadius, sizes, typography } from '../../theme';

const Input = forwardRef(
  (
    {
      label,
      placeholder,
      value,
      onChangeText,
      error,
      hint,
      leftIcon,
      rightIcon,
      onRightIconPress,
      secureTextEntry = false,
      multiline = false,
      numberOfLines = 1,
      maxLength,
      showCharCount = false,
      disabled = false,
      autoCapitalize = 'none',
      autoCorrect = false,
      keyboardType = 'default',
      returnKeyType = 'done',
      onSubmitEditing,
      onFocus,
      onBlur,
      style,
      inputStyle,
      containerStyle,
      ...props
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = useState(false);
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    const handleFocus = (e) => {
      setIsFocused(true);
      onFocus?.(e);
    };

    const handleBlur = (e) => {
      setIsFocused(false);
      onBlur?.(e);
    };

    const togglePasswordVisibility = () => {
      setIsPasswordVisible((v) => !v);
    };

    const getBorderColor = () => {
      if (error) return colors.error;
      if (isFocused) return colors.primary;
      return colors.border;
    };

    const renderLeftIcon = () => {
      if (!leftIcon) return null;
      return (
        <View style={styles.iconLeft}>
          <Ionicons
            name={leftIcon}
            size={20}
            color={isFocused ? colors.primary : colors.textMuted}
          />
        </View>
      );
    };

    const renderRightIcon = () => {
      if (secureTextEntry) {
        return (
          <TouchableOpacity
            onPress={togglePasswordVisibility}
            style={styles.iconRight}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons
              name={isPasswordVisible ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color={colors.textMuted}
            />
          </TouchableOpacity>
        );
      }

      if (rightIcon) {
        return (
          <TouchableOpacity
            onPress={onRightIconPress}
            style={styles.iconRight}
            disabled={!onRightIconPress}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons
              name={rightIcon}
              size={20}
              color={colors.textMuted}
            />
          </TouchableOpacity>
        );
      }

      return null;
    };

    return (
      <View style={[styles.container, containerStyle]}>
        {label && (
          <Text variant="label" style={styles.label}>
            {label}
          </Text>
        )}

        <View
          style={[
            styles.inputContainer,
            {
              borderColor: getBorderColor(),
              backgroundColor: disabled
                ? colors.backgroundTertiary
                : colors.backgroundElevated,
            },
            multiline && {
              height: 'auto',
              minHeight: sizes.inputHeight * numberOfLines,
              paddingVertical: spacing.ms,
              alignItems: 'flex-start',
            },
            style,
          ]}
        >
          {renderLeftIcon()}

          <TextInput
            ref={ref}
            style={[
              styles.input,
              leftIcon && styles.inputWithLeftIcon,
              (rightIcon || secureTextEntry) && styles.inputWithRightIcon,
              multiline && styles.multilineInput,
              inputStyle,
            ]}
            placeholder={placeholder}
            placeholderTextColor={colors.textMuted}
            value={value}
            onChangeText={onChangeText}
            secureTextEntry={secureTextEntry && !isPasswordVisible}
            multiline={multiline}
            numberOfLines={numberOfLines}
            maxLength={maxLength}
            editable={!disabled}
            autoCapitalize={autoCapitalize}
            autoCorrect={autoCorrect}
            keyboardType={keyboardType}
            returnKeyType={returnKeyType}
            onSubmitEditing={onSubmitEditing}
            onFocus={handleFocus}
            onBlur={handleBlur}
            {...props}
          />

          {renderRightIcon()}
        </View>

        <View style={styles.bottomRow}>
          {error ? (
            <Text variant="caption" color="error">
              {error}
            </Text>
          ) : hint ? (
            <Text variant="caption" color="muted">
              {hint}
            </Text>
          ) : (
            <View />
          )}

          {showCharCount && maxLength && (
            <Text variant="caption" color="muted">
              {(value?.length || 0)}/{maxLength}
            </Text>
          )}
        </View>
      </View>
    );
  }
);

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  label: {
    marginBottom: spacing.xs,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: sizes.inputHeight,
    borderWidth: 1,
    borderRadius: borderRadius.full,
    paddingHorizontal: spacing.md,
  },
  input: {
    flex: 1,
    height: '100%',
    color: colors.textPrimary,
    fontSize: 16,
    fontFamily: typography.body.fontFamily,
  },
  inputWithLeftIcon: {
    paddingLeft: spacing.xs,
  },
  inputWithRightIcon: {
    paddingRight: spacing.xs,
  },
  multilineInput: {
    textAlignVertical: 'top',
    paddingTop: 0,
  },
  iconLeft: {
    marginRight: spacing.xs,
  },
  iconRight: {
    marginLeft: spacing.xs,
    padding: spacing.xs,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.xs,
    minHeight: 18,
  },
});

export default Input; 