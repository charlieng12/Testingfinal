import React, { memo } from 'react'; 
import {
  View,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  RefreshControl,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, layout } from '../../theme';
import Loader from './Loader';

const ScreenWrapper = ({
  children,
  safe = true,
  scroll = false,
  padded = false,
  loading = false,
  refreshing = false,
  onRefresh,
  keyboardAvoiding = false,
  backgroundColor = colors.transparent,
  contentContainerStyle,
  style,
  ...props
}) => {
  const Container = safe ? SafeAreaView : View;

  const renderContent = () => {
    if (scroll) {
      return (
        <ScrollView
          contentContainerStyle={[
            { flexGrow: 1 },
            padded && { paddingHorizontal: layout.screenPaddingHorizontal },
            contentContainerStyle,
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          refreshControl={
            onRefresh ? (
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
                tintColor={colors.primary}
                colors={[colors.primary]}
              />
            ) : undefined
          }
          {...props}
        >
          {children}
        </ScrollView>
      );
    }

    return (
      <View
        style={[
          { flex: 1 },
          padded && { paddingHorizontal: layout.screenPaddingHorizontal },
          style,
        ]}
        {...props}
      >
        {children}
      </View>
    );
  };

  return (
    <Container
      style={styles.container}
      edges={safe ? ['top', 'left', 'right'] : undefined}
    >
      <LinearGradient
        colors={colors.gradients.appBackground}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={StyleSheet.absoluteFill}
        pointerEvents="none" 
      />

      {backgroundColor !== colors.transparent && (
        <View style={[StyleSheet.absoluteFill, { backgroundColor }]} />
      )}

      {keyboardAvoiding ? (
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
        >
          {renderContent()}
        </KeyboardAvoidingView>
      ) : (
        renderContent()
      )}

      {loading && <Loader fullScreen />}
    </Container>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default memo(ScreenWrapper); 