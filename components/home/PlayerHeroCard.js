import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Text } from '../common';
import { colors, spacing, borderRadius } from '../../theme';

const PlayerHeroCard = ({
  image,
  title = 'Lionel Andrés Messi',
  subtitle = 'Top form over the last 10 games',
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      <LinearGradient
        colors={[colors.blue, colors.purple]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.content}>
          <View style={styles.textBlock}>
            <Text variant="h2" style={styles.title}>
              {title}
            </Text>
            <Text variant="body" color="muted" style={styles.subtitle}>
              {subtitle}
            </Text>
          </View>
          {image && (
            <Image
              source={image}
              style={styles.image}
              resizeMode="cover"
            />
          )}
        </View>
      </LinearGradient>
    </View>
  );
};

export default PlayerHeroCard;

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    marginBottom: spacing.lg,
  },
  gradient: {
    padding: spacing.md,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  textBlock: {
    flex: 1.4,
  },
  title: {
    marginBottom: spacing.xs,
  },
  subtitle: {
    maxWidth: 220,
  },
  image: {
    flex: 0.9,
    width: 100,
    height: 120,
    borderRadius: 20,
  },
}); 