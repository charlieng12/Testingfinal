import React from 'react';
import { View } from 'react-native';
import { ScreenWrapper, Text, Button } from '../../components/common';
import { useAuth } from '../../hooks';
import { colors, spacing } from '../../theme';

const ProfileScreen = () => {
  const { user, logout } = useAuth();

  return (
    <ScreenWrapper
      safe
      scroll={false}
      backgroundColor={colors.transparent}
      contentContainerStyle={{ padding: spacing.lg }}
    >
      <View>
        <Text variant="h1">Profile</Text>
        <Text variant="body" style={{ marginTop: spacing.md }}>
          {user?.name || 'Guest'}
        </Text>
        <Text variant="body" color="muted">
          {user?.email || 'Not signed in'}
        </Text>

        <Button
          title="Logout"
          variant="danger"
          onPress={logout}
          style={{ marginTop: spacing.lg }}
        />
      </View>
    </ScreenWrapper>
  );
};

export default ProfileScreen; 