import React from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import { Text } from '../common';
import { colors, spacing, borderRadius } from '../../theme';

const SPORT_ITEMS = [
  {
    id: 'mlb',
    label: 'MLB',
    icon: require('../../../assets/icons/mlb.png'),
    color: colors.sports.mlb,
  },
  {
    id: 'nfl',
    label: 'NFL',
    icon: require('../../../assets/icons/nfl.png'),
    color: colors.sports.nfl,
  },
  {
    id: 'nba',
    label: 'NBA',
    icon: require('../../../assets/icons/nba.png'),
    color: colors.sports.nba,
  },
  {
    id: 'mls',
    label: 'MLS',
    icon: require('../../../assets/icons/mls.png'),
    color: colors.primary,
  },
];

const SportTabs = ({
  selectedSport = 'nfl',
  onSelectSport,
  style,
  ...props
}) => {
  const handleSelect = (id) => {
    onSelectSport?.(id);
  };

  return (
    <View style={[styles.container, style]} {...props}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {SPORT_ITEMS.map((sport) => {
          const isActive = selectedSport === sport.id;
          return (
            <TouchableOpacity
              key={sport.id}
              activeOpacity={0.85}
              onPress={() => handleSelect(sport.id)}
              style={styles.itemWrapper}
            >
              <View
                style={[
                  styles.circle,
                  {
                    borderColor: isActive ? sport.color : colors.border,
                    backgroundColor: colors.backgroundSecondary,
                  },
                  isActive && {
                    shadowColor: sport.color,
                    shadowOpacity: 0.45,
                    shadowRadius: 18,
                    shadowOffset: { width: 0, height: 0 },
                  },
                ]}
              >
                {sport.icon ? (
                  <Image
                    source={sport.icon}
                    style={styles.iconImage}
                    resizeMode="contain"
                  />
                ) : (
                  <Text
                    style={[
                      styles.circleLabel,
                      { color: isActive ? sport.color : colors.textSecondary },
                    ]}
                  >
                    {sport.label}
                  </Text>
                )}
              </View>
              <Text
                variant="caption"
                color={isActive ? 'secondary' : 'muted'}
                style={styles.label}
              >
                {sport.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default SportTabs;

const CIRCLE_SIZE = 56;

const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.sm,
  },
  scrollContent: {
    paddingHorizontal: spacing.sm,
  },
  itemWrapper: {
    alignItems: 'center',
    marginRight: spacing.md,
  },
  circle: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconImage: {
    width: CIRCLE_SIZE * 0.7,
    height: CIRCLE_SIZE * 0.7,
  },
  circleLabel: {
    fontSize: 14,
    fontWeight: '700',
  },
  label: {
    marginTop: spacing.xs,
    textAlign: 'center',
  },
}); 