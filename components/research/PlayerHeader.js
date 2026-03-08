import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Text, Avatar, Badge } from '../common';
import { colors, spacing, borderRadius } from '../../theme';

const normalizePlayer = (player) => {
  if (!player) return {};

  const name =
    player.name ||
    player.fullName ||
    player.playerName ||
    [player.firstName, player.lastName].filter(Boolean).join(' ') ||
    'Unknown Player';

  const firstName = player.firstName || name.split(' ')[0] || '';
  const lastName =
    player.lastName || name.split(' ').slice(1).join(' ') || '';

  const teamFull =
    player.teamFull ||
    player.teamName ||
    player.teamLong ||
    player.team ||
    '';

  const team =
    player.team ||
    player.teamAbbrev ||
    player.teamShort ||
    '';

  const position =
    player.position ||
    player.pos ||
    '';

  const jersey = player.jersey || player.jerseyNumber || null;
  const status = player.status || null;
  const image = player.image || player.playerImage || null;
  const sport = player.sport || player.league || 'nba';

  return {
    ...player,
    name,
    firstName,
    lastName,
    team,
    teamFull,
    position,
    jersey,
    status,
    image,
    sport,
  };
};

const normalizeGame = (game, team) => {
  if (!game) return {};

  const opponent =
    game.opponent ||
    game.vsTeam ||
    game.opponentTeam ||
    '';

  const time =
    game.time ||
    game.displayTime ||
    game.startTime ||
    '';

  const isHome =
    typeof game.isHome === 'boolean'
      ? game.isHome
      : game.homeTeam === team || game.home === team;

  return { opponent, time, isHome };
};

const PlayerHeader = ({
  player,
  game,
  isFavorite = false,
  onFavoriteToggle,
  onBackPress,
  showBack = true,
  animated = true,
  variant = 'default', // 'default' | 'hero'
  style,
  ...props
}) => {
  const p = normalizePlayer(player);
  const g = normalizeGame(game, p.team);

  const displayName = p.name || `${p.firstName} ${p.lastName}`.trim();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    if (animated) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 450,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 450,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      fadeAnim.setValue(1);
      slideAnim.setValue(0);
    }
  }, [animated, fadeAnim, slideAnim]);

  if (variant === 'hero') {
    return (
      <Animated.View
        style={[
          styles.heroContainer,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
          style,
        ]}
        {...props}
      >
        <LinearGradient
          colors={[colors.primaryDark, colors.black]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={styles.heroGradient}
        />

        {showBack && onBackPress && (
          <TouchableOpacity onPress={onBackPress} style={styles.heroBackButton}>
            <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
        )}

        {onFavoriteToggle && (
          <TouchableOpacity
            onPress={onFavoriteToggle}
            style={styles.heroFavoriteButton}
          >
            <Ionicons
              name={isFavorite ? 'heart' : 'heart-outline'}
              size={24}
              color={isFavorite ? colors.error : colors.textPrimary}
            />
          </TouchableOpacity>
        )}

        <View style={styles.heroImageContainer}>
          {p.image ? (
            <Image
              source={typeof p.image === 'string' ? { uri: p.image } : p.image}
              style={styles.heroImage}
              resizeMode="cover"
            />
          ) : (
            <Avatar
              name={displayName}
              size="xlarge"
              showBorder
              borderColor={colors.primary}
            />
          )}
        </View>

        <Text variant="h1" align="center" style={styles.heroName}>
          {displayName}
        </Text>

        <View style={styles.heroMeta}>
          {(p.teamFull || p.team) && (
            <Badge
              label={p.teamFull || p.team}
              variant="default"
              style={styles.darkBadge}
            />
          )}
          {p.position && (
            <Badge
              label={p.position}
              style={[styles.heroBadge, styles.darkBadge]}
            />
          )}
          {p.jersey && (
            <Badge
              label={`#${p.jersey}`}
              style={[styles.heroBadge, styles.darkBadge]}
            />
          )}
        </View>

        {(g.opponent || g.time) && (
          <View style={styles.heroGameInfo}>
            {g.opponent && (
              <Text variant="body" color="muted">
                {g.isHome ? 'vs' : '@'} {g.opponent}
              </Text>
            )}
            {g.time && (
              <Text
                variant="body"
                color="primary"
                style={{ marginLeft: g.opponent ? spacing.xs : 0 }}
              >
                • {g.time}
              </Text>
            )}
          </View>
        )}
      </Animated.View>
    );
  }

  // default variant
  return (
    <Animated.View
      style={[
        styles.container,
        { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
        style,
      ]}
      {...props}
    >
      <LinearGradient
        colors={colors.gradients.card}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.content}>
        <View style={styles.avatarSection}>
          <Avatar
            source={p.image ? { uri: p.image } : null}
            name={displayName}
            size="large"
            showBorder
            borderColor={colors.primary}
          />
          {p.status && (
            <Badge
              label={p.status}
              variant={p.status === 'Active' ? 'success' : 'warning'}
              size="small"
              style={styles.statusBadge}
            />
          )}
        </View>

        <View style={styles.infoSection}>
          <Text variant="h2" numberOfLines={1} style={styles.playerName}>
            {displayName}
          </Text>

          <View style={styles.metaRow}>
            {(p.teamFull || p.team) && (
              <Text variant="bodyMedium" color="muted" numberOfLines={1}>
                {p.teamFull || p.team}
              </Text>
            )}
            {p.position && (
              <>
                <View style={styles.dot} />
                <Text variant="bodyMedium" color="muted">
                  {p.position}
                </Text>
              </>
            )}
          </View>

          {(g.opponent || g.time) && (
            <View style={styles.gameInfo}>
              <Ionicons
                name={g.isHome ? 'home' : 'airplane'}
                size={14}
                color={colors.textMuted}
              />
              {g.opponent && (
                <Text
                  variant="caption"
                  color="muted"
                  style={styles.gameText}
                  numberOfLines={1}
                >
                  {g.isHome ? 'vs' : '@'} {g.opponent}
                </Text>
              )}
              {g.time && (
                <>
                  <View style={styles.dot} />
                  <Text variant="caption" color="primary">
                    {g.time}
                  </Text>
                </>
              )}
            </View>
          )}
        </View>
      </View>
    </Animated.View>
  );
};

export default PlayerHeader;

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
  },
  avatarSection: {
    position: 'relative',
  },
  statusBadge: {
    position: 'absolute',
    bottom: -4,
    right: -4,
  },
  infoSection: {
    flex: 1,
    marginLeft: spacing.md,
  },
  playerName: {
    marginBottom: spacing.xxs,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.textMuted,
    marginHorizontal: spacing.xs,
  },
  gameInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  gameText: {
    marginLeft: spacing.xs,
  },

  heroContainer: {
    alignItems: 'center',
    paddingTop: spacing.xxl,
    paddingBottom: spacing.lg,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  heroGradient: {
    ...StyleSheet.absoluteFillObject,
  },
  heroBackButton: {
    position: 'absolute',
    top: spacing.md,
    left: spacing.md,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(30,30,30,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  heroFavoriteButton: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(30,30,30,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  heroImageContainer: {
    marginBottom: spacing.md,
  },
  heroImage: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  heroName: {
    marginBottom: spacing.sm,
  },
  heroMeta: {
    flexDirection: 'row',
    marginBottom: spacing.sm,
  },
  heroBadge: {
    marginLeft: spacing.xs,
  },
  darkBadge: {
    backgroundColor: colors.backgroundTertiary,
    borderColor: colors.border,
  },
  heroGameInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
}); 