import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ScreenWrapper, Text, Button } from '../../components/common';
import { colors, spacing } from '../../theme';
import { NAVIGATORS } from '../../constants';

const NotFoundScreen = () => {
  const navigation = useNavigation();

  const goHome = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: NAVIGATORS.MAIN_TABS }],
    });
  };

  return (
    <ScreenWrapper
      safe
      scroll={false}
      backgroundColor={colors.transparent}
      contentContainerStyle={styles.container}
    >
      <View style={styles.content}>
        <Text variant="h1" align="center">
          404
        </Text>
        <Text variant="h2" align="center" style={{ marginTop: spacing.xs }}>
          Screen not found
        </Text>
        <Text
          variant="body"
          color="muted"
          align="center"
          style={{ marginTop: spacing.sm, maxWidth: 280 }}
        >
          The page you’re looking for doesn’t exist or may have been moved.
        </Text>

        <Button
          title="Go back home"
          onPress={goHome}
          fullWidth
          style={{ marginTop: spacing.lg }}
        />
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
  },
});

export default NotFoundScreen; 