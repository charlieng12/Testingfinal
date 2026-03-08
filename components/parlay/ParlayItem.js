import React, { useRef } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Animated,
  PanResponder,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Text, Avatar } from '../common';
import { colors, spacing, borderRadius } from '../../theme';

const getLetterGrade = (hitRate, explicitGrade) => {
  if (explicitGrade) return explicitGrade;
  const v = Number(hitRate) || 0;
  if (v >= 90) return 'A+';
  if (v >= 80) return 'A';
  if (v >= 70) return 'B+';
  if (v >= 60) return 'B';
  if (v >= 50) return 'C';
  return 'D';
};

const getGradeColors = (grade) => {
  const letter = (grade || '').charAt(0).toUpperCase();
  switch (letter) {
    case 'A':
      return { bg: '#22C55E33', text: '#22C55E' };
    case 'B':
      return { bg: '#FACC1533', text: '#FACC15' };
    case 'C':
      return { bg: '#FB923C33', text: '#FB923C' };
    default:
      return { bg: '#EF444433', text: '#EF4444' };
  }
};

const ParlayItem = ({
  player,
  prop,
  hitRate,
  grade: explicitGrade,
  game,
  onRemove,
  onPress,
  swipeable = true,
  index = 0,
  style,
  ...props
}) => {
  const legNumber = index + 1;

  const playerName =
    player?.name ||
    player?.playerName ||
    [player?.firstName, player?.lastName].filter(Boolean).join(' ') ||
    'Player';

  const team =
    player?.team ||
    player?.teamAbbrev ||
    player?.teamShort ||
    '';

  const image = player?.image || player?.playerImage || null;

  const type =
    prop?.type ||
    prop?.statType ||
    prop?.statID ||
    'Prop';

  const overUnder =
    prop?.overUnder ||
    prop?.ou ||
    'Over';

  const line = prop?.line ?? prop?.propLine ?? '';
  const odds = prop?.odds || prop?.americanOdds || '';

  const opponent =
    game?.opponent ||
    game?.vsTeam ||
    game?.awayTeam ||
    '';

  const displayTime =
    game?.displayTime ||
    game?.time ||
    game?.startTime ||
    '';

  const title = `${playerName}${team ? ` (${team})` : ''}`;

  const propLine = `${overUnder} ${line} ${type}`.trim();
  const timeLine = displayTime || opponent ? `${opponent ? `vs ${opponent}` : ''} ${displayTime || ''}`.trim() : '';

  const displayHitRate =
    hitRate ??
    prop?.hitRate ??
    prop?.stats?.l10?.percentage ??
    0;

  const grade = getLetterGrade(displayHitRate, explicitGrade);
  const gradeColors = getGradeColors(grade);

  const translateX = useRef(new Animated.Value(0)).current;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => swipeable,
      onMoveShouldSetPanResponder: (_, gestureState) =>
        swipeable && Math.abs(gestureState.dx) > 10,
      onPanResponderMove: (_, gestureState) => {
        if (gestureState.dx < 0) {
          translateX.setValue(Math.max(gestureState.dx, -100));
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dx < -80) {
          Animated.timing(translateX, {
            toValue: -500,
            duration: 200,
            useNativeDriver: true,
          }).start(() => onRemove?.());
        } else {
          Animated.spring(translateX, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
        }
      },
    })
  ).current;

  return (
    <View style={[styles.wrapper, style]}>
      <Animated.View
        {...(swipeable ? panResponder.panHandlers : {})}
        style={[styles.animatedContainer, { transform: [{ translateX }] }]}
        {...props}
      >
        <View style={styles.card}>
          <TouchableOpacity
            activeOpacity={onPress ? 0.8 : 1}
            onPress={onPress}
            style={styles.content}
          >
            <View style={styles.leftSection}>
              <View style={styles.legBadge}>
                <Text style={styles.legText}>{legNumber}</Text>
              </View>
              <Avatar
                source={image ? { uri: image } : null}
                name={playerName}
                size="small"
                showBorder
                borderColor={colors.secondary}
              />
              <View style={styles.textBlock}>
                <Text variant="bodyMedium" numberOfLines={1} style={styles.title}>
                  {title}
                </Text>
                {propLine ? (
                  <Text
                    variant="caption"
                    color="muted"
                    numberOfLines={1}
                    style={styles.propLine}
                  >
                    {propLine} {odds ? `(${odds})` : ''}
                  </Text>
                ) : null}
                {timeLine ? (
                  <Text
                    variant="caption"
                    color="muted"
                    numberOfLines={1}
                    style={styles.timeLine}
                  >
                    {timeLine}
                  </Text>
                ) : null}
              </View>
            </View>

            <View style={styles.rightSection}>
              <View
                style={[
                  styles.gradeBadge,
                  { backgroundColor: gradeColors.bg },
                ]}
              >
                <Text
                  style={[
                    styles.gradeText,
                    { color: gradeColors.text },
                  ]}
                >
                  {grade}
                </Text>
              </View>
              <Text variant="caption" color="muted" style={styles.hitText}>
                {displayHitRate || '--'}% hit
              </Text>
              <TouchableOpacity
                onPress={onRemove}
                style={styles.removeButton}
                hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
              >
                <Ionicons
                  name="close-circle"
                  size={20}
                  color={colors.error}
                />
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </View>
  );
};

export default ParlayItem;

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: spacing.sm,
  },
  animatedContainer: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  card: {
    borderRadius: borderRadius.lg,
    backgroundColor: colors.backgroundSecondary,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.ms,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1.6,
  },
  legBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.backgroundElevated,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  legText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textMuted,
  },
  textBlock: {
    flex: 1,
    marginLeft: spacing.sm,
  },
  title: {
    marginBottom: 2,
  },
  propLine: {
    marginTop: 2,
  },
  timeLine: {
    marginTop: 2,
  },
  rightSection: {
    alignItems: 'flex-end',
    flex: 0.9,
  },
  gradeBadge: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gradeText: {
    fontSize: 14,
    fontWeight: '800',
  },
  hitText: {
    marginTop: spacing.xs,
  },
  removeButton: {
    marginTop: spacing.xs,
  },
}); 