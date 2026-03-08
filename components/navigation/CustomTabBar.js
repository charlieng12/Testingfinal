import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing, borderRadius, layout, shadows } from '../../theme';
import Text from '../common/Text';
import TabBarIcon from './TabBarIcon';
import { useParlay } from '../../hooks';

// ICON mapping for route names
const ICONS = {
  HomeTab: 'home',
  DFSTab: 'game-controller',
  CheatSheetTab: 'document-text',
  PropResearchTab: 'search',
  ParlayBuilderTab: 'layers',
};

// LABEL mapping for route names
const LABELS = {
  HomeTab: 'Home',
  DFSTab: 'DFS',
  CheatSheetTab: 'Sheet',
  PropResearchTab: 'Research',
  ParlayBuilderTab: 'Parlay',
};

const CustomTabBar = ({ state, descriptors, navigation }) => {
  const insets = useSafeAreaInsets();
  const { totalPicks } = useParlay();

  return (
    <View
      style={[
        styles.container,
        {
          paddingBottom: insets.bottom > 0 ? insets.bottom : spacing.sm,
        },
      ]}
    >
      <LinearGradient
        colors={colors.gradients.bottomBar}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.bar}>
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;
          const iconName = ICONS[route.name] ?? 'ellipse';
          const label = LABELS[route.name] ?? route.name;

          const badge =
            route.name === 'ParlayBuilderTab' && totalPicks > 0
              ? totalPicks
              : undefined;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          const onLongPress = () => {
            navigation.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };

          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              onLongPress={onLongPress}
              activeOpacity={0.9}
              style={styles.tab}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={label}
            >
              <TabBarIcon
                name={iconName}
                focused={isFocused}
                badge={badge}
              />
              <Text
                variant="caption"
                style={[
                  styles.label,
                  {
                    color: isFocused ? colors.secondary : colors.textMuted,
                  },
                ]}
                numberOfLines={1}
              >
                {label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: spacing.sm,
    right: spacing.sm,
    bottom: spacing.sm,
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    ...shadows.tabBar,
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    height: layout.tabBarHeight,
    paddingHorizontal: spacing.xs,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xs,
  },
  label: {
    marginTop: 2,
    textAlign: 'center',
    fontSize: 10,
    fontWeight: '600',
  },
});

export default CustomTabBar; 