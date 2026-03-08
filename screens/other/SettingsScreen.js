import React from 'react';
import { View, Switch } from 'react-native';
import { ScreenWrapper, Text } from '../../components/common';
import { colors, spacing } from '../../theme';

const SettingsScreen = () => {
  const [notifications, setNotifications] = React.useState(true);
  const [haptics, setHaptics] = React.useState(true);

  return (
    <ScreenWrapper
      safe
      scroll={false}
      backgroundColor={colors.transparent}
      contentContainerStyle={{ padding: spacing.lg }}
    >
      <Text variant="h1">Settings</Text>

      <View
        style={{
          marginTop: spacing.lg,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Text variant="body">Push Notifications</Text>
        <Switch
          value={notifications}
          onValueChange={setNotifications}
          thumbColor={notifications ? colors.primary : colors.border}
        />
      </View>

      <View
        style={{
          marginTop: spacing.md,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Text variant="body">Haptic Feedback</Text>
        <Switch
          value={haptics}
          onValueChange={setHaptics}
          thumbColor={haptics ? colors.primary : colors.border}
        />
      </View>
    </ScreenWrapper>
  );
};

export default SettingsScreen; 