import React, { memo } from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Text, Avatar } from '../common';
import { colors, spacing } from '../../theme';

// Clamp EV display between -10% and +10%
const clampEV = (value) => {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return null;
  }
  const n = Number(value);
  if (n > 10) return 10;
  if (n < -10) return -10;
  return n;
};

const PlayerGradeCard = ({
  player,
  prop,
  game,
  grade,
  hitRateL10,   // main "Hit Rate"
  hitRateL5,
  hitRateL25,
  hitRateH2H, 
  edgePercent,
  hideEV = false,
  bookName = 'Sportsbook',
  onPress,
  onAddToParlay,
  inParlay = false,
  style,
}) => {
  const safe = (val) => {
    if (val === null || val === undefined) return '';
    if (typeof val === 'object') {
      return val.american ?? val.value ?? val.line ?? '';
    }
    return String(val);
  };

  const lineValue = safe(prop?.line);
  const type = safe(prop?.type);
  const oddsValue = safe(prop?.odds);

  const isBinary =
    type.toLowerCase().includes('double') ||
    type.toLowerCase().includes('triple');

  const lineDisplay = isBinary ? '' : lineValue || '—';
  const ouDisplay = isBinary ? 'TO RECORD' : safe(prop?.overUnder);

  const g = safe(grade);
  const firstLetter = g.charAt(0).toUpperCase();
  let gColor = colors.warning;
  if (firstLetter === 'A') gColor = colors.success;
  else if (firstLetter === 'B') gColor = colors.warning;
  else if (firstLetter === 'C') gColor = colors.hitRateAverage;
  else if (firstLetter === 'D' || firstLetter === 'F') gColor = colors.error;

  const formatStat = (val) => (val !== undefined && val !== null ? `${Math.round(Number(val))}%` : '--');

  const displayL5 = formatStat(hitRateL5);
  const displayL10 = formatStat(hitRateL10);
  const displayL25 = formatStat(hitRateL25);
  const displayH2H = formatStat(hitRateH2H);

  const clampedEV = clampEV(edgePercent);

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[styles.container, style]}
    >
      <View style={styles.mainContent}>
        {/* Top Row: Avatar + Name + Grade */}
        <View style={styles.topRow}>
          <Avatar
            source={player?.image ? { uri: player.image } : null}
            name={safe(player?.name)}
            size="medium"
            style={styles.avatar}
          />

          <View style={styles.playerBlock}>
            <Text style={styles.playerName} numberOfLines={1}>
              {safe(player?.name)}{' '}
              <Text style={styles.teamText}>({safe(player?.team)})</Text>
            </Text>
            {game?.opponent && (
              <Text style={styles.vsText}>vs {safe(game.opponent)}</Text>
            )}
          </View>

          <View style={[styles.gradeBox, { borderColor: gColor }]}>
            <Text style={[styles.gradeText, { color: gColor }]}>{g || '—'}</Text>
          </View>
        </View>

        {/* Middle Row: Prop Details + Add Button */}
        <View style={styles.lineRow}>
          <View style={styles.lineInfo}>
            <Text style={styles.betLabel}>
              {type} <Text style={styles.ouLabel}>{ouDisplay}</Text>
            </Text>
            <Text style={styles.lineValue}>
              {lineDisplay} <Text style={styles.oddsLabel}>{oddsValue}</Text>
            </Text>
          </View>

          {/* Add to Parlay Button */}
          {onAddToParlay && (
            <TouchableOpacity
              onPress={(e) => {
                e.stopPropagation();
                onAddToParlay();
              }}
              activeOpacity={0.7}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              style={[styles.addButton, inParlay && styles.addButtonActive]}
            >
              <Ionicons
                name={inParlay ? 'checkmark-circle' : 'add-circle-outline'}
                size={18}
                color={inParlay ? colors.success : colors.primary}
              />
              <Text
                style={[
                  styles.addButtonText,
                  { color: inParlay ? colors.success : colors.primary },
                ]}
              >
                {inParlay ? 'Added' : 'Add to Parlay'}
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Bottom Row: Stats Only (Centered) */}
        <View style={styles.statsRow}>
          <View style={styles.bookBadge}>
            <Text style={styles.bookName}>{bookName || 'Sportsbook'}</Text>
            <Text style={styles.bookOdds}>{oddsValue}</Text>
          </View>

          <View style={styles.statGroup}>
            {/* Displaying L10 here as "Hit Rate" */}
            <Text style={styles.statVal}>{displayL10}</Text>
            <Text style={styles.statLab}>Hit Rate</Text>
          </View>

          {!hideEV && (
            <View style={styles.statGroup}>
              <Text style={[styles.statVal, { color: colors.primary }]}>
                {clampedEV !== null ? `${clampedEV > 0 ? '+' : ''}${clampedEV}%` : '--'}
              </Text>
              <Text style={styles.statLab}>EV</Text>
            </View>
          )}
        </View>
      </View>

      {/* Footer Strip */}
      <View style={styles.footerStrip}>
        <Text style={styles.footerItem}>
          L5 <Text style={styles.footerHighlight}>{displayL5}</Text>
        </Text>
        <View style={styles.divider} />
        <Text style={styles.footerItem}>
          L10 <Text style={styles.footerHighlight}>{displayL10}</Text>
        </Text>
        <View style={styles.divider} />
        <Text style={styles.footerItem}>
          L25 <Text style={styles.footerHighlight}>{displayL25}</Text>
        </Text>
        <View style={styles.divider} />
        <Text style={styles.footerItem}>
          H2H <Text style={styles.footerHighlight}>{displayH2H}</Text>
        </Text>
      </View>
    </TouchableOpacity>
  );
};

// Optimization: Strict equality check
const arePropsEqual = (prevProps, nextProps) => {
  return (
    prevProps.inParlay === nextProps.inParlay &&
    prevProps.id === nextProps.id &&
    prevProps.hitRateL10 === nextProps.hitRateL10
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#0A0F1D',
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#1E293B',
    overflow: 'hidden',
  },
  mainContent: { padding: 14 },
  topRow: { flexDirection: 'row', alignItems: 'center' },
  avatar: { marginRight: 12 },
  playerBlock: { flex: 1 },
  playerName: { color: '#FFF', fontSize: 16, fontWeight: '700' },
  teamText: { color: '#94A3B8', fontWeight: '400', fontSize: 12 },
  vsText: { color: '#64748B', fontSize: 12, marginTop: 2 },
  gradeBox: {
    width: 42,
    height: 42,
    borderRadius: 8,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0F172A',
  },
  gradeText: { fontSize: 18, fontWeight: '900' },
  
  lineRow: {
    marginVertical: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  lineInfo: { flex: 1 },
  betLabel: {
    color: '#94A3B8',
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  ouLabel: { color: '#FFF', fontWeight: '700' },
  lineValue: { color: colors.primary, fontSize: 24, fontWeight: '900' },
  oddsLabel: { color: '#64748B', fontSize: 14, fontWeight: '400' },

  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#1E293B',
  },
  bookBadge: {
    backgroundColor: '#1E293B',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
    flexDirection: 'row',
    alignItems: 'center',
  },
  bookName: { color: '#FFF', fontSize: 11, fontWeight: '700', marginRight: 5 },
  bookOdds: { color: colors.primary, fontSize: 11, fontWeight: '600' },
  statGroup: { alignItems: 'center' },
  statVal: { color: '#FFF', fontSize: 15, fontWeight: '700' },
  statLab: { color: '#64748B', fontSize: 10, textTransform: 'uppercase' },

  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.primary,
    backgroundColor: 'rgba(37, 99, 235, 0.1)',
  },
  addButtonActive: {
    borderColor: colors.success,
    backgroundColor: 'rgba(34, 197, 94, 0.12)',
  },
  addButtonText: { 
    fontSize: 12, 
    fontWeight: '700', 
    marginLeft: 6 
  },

  footerStrip: {
    flexDirection: 'row',
    backgroundColor: '#020617',
    paddingVertical: 8,
    paddingHorizontal: 10,
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#1E293B',
  },
  footerItem: { color: '#64748B', fontSize: 10, fontWeight: '600' },
  footerHighlight: { color: '#FFF' },
  divider: { width: 1, height: '100%', backgroundColor: '#1E293B' },
});

export default memo(PlayerGradeCard, arePropsEqual); 