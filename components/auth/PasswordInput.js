import React, { useState, useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import Input from '../common/Input';
import Text from '../common/Text';
import { colors, spacing, borderRadius } from '../../theme';

const PasswordInput = ({
  label = 'Password',
  value = '',
  onChangeText,
  placeholder = 'Enter password',
  showStrength = true,
  showRequirements = false,
  minLength = 8,
  requireUppercase = true,
  requireLowercase = true,
  requireNumber = true,
  requireSpecial = false,
  onValidationChange,
  style,         
  inputStyle,    
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const strength = useMemo(() => {
    if (!value) return { score: 0, label: '', color: colors.textMuted, checks: {} };

    let score = 0;
    const checks = {
      length: value.length >= minLength,
      uppercase: /[A-Z]/.test(value),
      lowercase: /[a-z]/.test(value),
      number: /[0-9]/.test(value),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(value),
    };

    if (checks.length) score += 1;
    if (checks.uppercase) score += 1;
    if (checks.lowercase) score += 1;
    if (checks.number) score += 1;
    if (checks.special) score += 1;

    if (score <= 2) return { score, label: 'Weak', color: colors.error, checks };
    if (score <= 3) return { score, label: 'Fair', color: colors.warning, checks };
    if (score <= 4) return { score, label: 'Good', color: colors.hitRateGood, checks };
    return { score, label: 'Strong', color: colors.success, checks };
  }, [value, minLength]);

  const isValid = useMemo(() => {
    const checks = strength.checks || {};
    let valid = checks.length;
    if (requireUppercase) valid = valid && checks.uppercase;
    if (requireLowercase) valid = valid && checks.lowercase;
    if (requireNumber) valid = valid && checks.number;
    if (requireSpecial) valid = valid && checks.special;
    return !!valid;
  }, [strength, requireUppercase, requireLowercase, requireNumber, requireSpecial]);

  React.useEffect(() => {
    onValidationChange?.(isValid);
  }, [isValid, onValidationChange]);

  const renderStrengthBar = () => {
    if (!showStrength || !value) return null;

    const totalBars = 5;
    const active = strength.score;

    return (
      <View style={styles.strengthRow}>
        <View style={styles.bars}>
          {Array.from({ length: totalBars }).map((_, i) => (
            <View
              key={i}
              style={[
                styles.strengthBar,
                i < active && { backgroundColor: strength.color },
              ]}
            />
          ))}
        </View>
        <Text variant="caption" style={[styles.strengthLabel, { color: strength.color }]}>
          {strength.label}
        </Text>
      </View>
    );
  };

  const renderRequirements = () => {
    if (!showRequirements || !isFocused) return null;

    const checks = strength.checks || {};
    const reqs = [
      { label: `At least ${minLength} characters`, met: checks.length },
    ];
    if (requireUppercase) reqs.push({ label: 'One uppercase letter', met: checks.uppercase });
    if (requireLowercase) reqs.push({ label: 'One lowercase letter', met: checks.lowercase });
    if (requireNumber) reqs.push({ label: 'One number', met: checks.number });
    if (requireSpecial) reqs.push({ label: 'One special character', met: checks.special });

    return (
      <View style={styles.requirements}>
        {reqs.map((r, idx) => (
          <View key={idx} style={styles.requirementRow}>
            <Ionicons
              name={r.met ? 'checkmark-circle' : 'ellipse-outline'}
              size={16}
              color={r.met ? colors.success : colors.textMuted}
            />
            <Text
              variant="caption"
              style={[
                styles.requirementText,
                r.met && { color: colors.success },
              ]}
            >
              {r.label}
            </Text>
          </View>
        ))}
      </View>
    );
  };

  return (
    <View style={style}>
      <Input
        label={label}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        secureTextEntry
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        style={inputStyle}      
        {...props}
      />
      {renderStrengthBar()}
      {renderRequirements()}
    </View>
  );
};

const styles = StyleSheet.create({
  strengthRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xs,
    marginBottom: spacing.xs,
  },
  bars: {
    flex: 1,
    flexDirection: 'row',
    gap: 2,
  },
  strengthBar: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border,
  },
  strengthLabel: {
    marginLeft: spacing.sm,
    fontWeight: '600',
  },
  requirements: {
    backgroundColor: colors.backgroundElevated,
    borderRadius: borderRadius.md,
    padding: spacing.ms,
    marginTop: spacing.xs,
  },
  requirementRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  requirementText: {
    marginLeft: spacing.sm,
  },
});

export default PasswordInput; 