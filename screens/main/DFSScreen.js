import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  RefreshControl,
  ActivityIndicator,
  FlatList,
  InteractionManager,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { ScreenWrapper, Text, EmptyState, ActionSheet } from '../../components/common';
import PlayerGradeCard from '../../components/home/PlayerGradeCard';
import dfsService from '../../services/dfsService';
import { DETAIL_SCREENS } from '../../constants';
import { colors } from '../../theme';
import { useParlay } from '../../hooks';

const SPORTS_FILTERS = [
  { id: 'nba', label: 'NBA' },
  { id: 'nfl', label: 'NFL' },
  { id: 'mlb', label: 'MLB' },
  { id: 'nhl', label: 'NHL' },
];

const DFS_BOOKS = [
  { id: 'prizepicks', label: 'PrizePicks' },
  { id: 'underdog', label: 'Underdog' },
  { id: 'betr', label: 'Betr' },
];

const PAGE_SIZE = 15;

const DFSScreen = () => {
  const navigation = useNavigation();
  const { addPick, maxPicks, isInParlay, totalPicks } = useParlay();

  const [selectedSport, setSelectedSport] = useState('nba');
  const [selectedPlatform, setSelectedPlatform] = useState('prizepicks');
  const [showPlatformSheet, setShowPlatformSheet] = useState(false);
  
  const [allProps, setAllProps] = useState([]);
  const [visibleProps, setVisibleProps] = useState([]);
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);

  const mapDFSItems = useCallback(
    (items) =>
      items.map((item, index) => {
        const stats = item.stats || {};
        const l10 = stats.l10 ?? item.chanceToHit;
        const l5 = stats.l5 ?? item.chanceToHit;
        const l25 = stats.l25 ?? item.chanceToHit;
        const h2h = stats.h2h !== undefined ? stats.h2h : undefined;

        let cleanID = item.playerID;
        if (!cleanID && item.id && item.id.includes('-')) {
           const match = item.id.match(/([A-Z]+_[A-Z]+_\d+_[A-Z]+)/);
           if (match) cleanID = match[0];
        }

        return {
          id: item.id || `dfs_${index}`,
          player: {
            id: cleanID || item.id,
            name: item.playerName || item.player || 'Unknown',
            team: item.team || '',
            image: null,
            sport: selectedSport.toUpperCase(),
          },
          prop: {
            type: item.stat || 'Prop',
            overUnder: item.overUnder || 'over',
            line: item.line,
            odds: item.base?.odds ?? 100,
          },
          game: { opponent: item.opponent || '' },
          grade: item.dfsGrade || '',
          hitRateL10: l10,
          hitRateL5: l5,
          hitRateL25: l25,
          hitRateH2H: h2h,
          bookName: item.base?.bookmaker || selectedPlatform,
          deeplink: item.base?.deeplink,
        };
      }),
    [selectedSport, selectedPlatform]
  );

  const fetchDFSProps = useCallback(
    async (forceRefresh = false) => {
      if (!forceRefresh) setLoading(true);
      else setRefreshing(true);

      InteractionManager.runAfterInteractions(async () => {
        try {
          const res = await dfsService.getDFSProps({
            sport: selectedSport,
            basePlatform: selectedPlatform,
            limit: 50
          });
          const list = Array.isArray(res?.data) ? res.data : Array.isArray(res) ? res : [];
          
          const mapped = mapDFSItems(list);
          setAllProps(mapped);
          setVisibleProps(mapped.slice(0, PAGE_SIZE));
          setPage(1);

        } catch (error) {
          setAllProps([]);
          setVisibleProps([]);
        } finally {
          setLoading(false);
          setRefreshing(false);
        }
      });
    },
    [selectedSport, selectedPlatform, mapDFSItems]
  );

  useEffect(() => {
    fetchDFSProps(false);
  }, [selectedSport, selectedPlatform, fetchDFSProps]);

  const onRefresh = () => {
    fetchDFSProps(true);
  };

  const loadMore = () => {
    if (loadingMore || visibleProps.length >= allProps.length) return;
    
    setLoadingMore(true);
    setTimeout(() => {
      const nextPage = page + 1;
      const nextBatch = allProps.slice(0, nextPage * PAGE_SIZE);
      setVisibleProps(nextBatch);
      setPage(nextPage);
      setLoadingMore(false);
    }, 100);
  };

  const handleCardPress = useCallback(
    (item) => {
      requestAnimationFrame(() =>
        navigation.navigate(DETAIL_SCREENS.PLAYER_DETAIL, {
          player: item.player,
          selectedProp: item.prop,
        })
      );
    },
    [navigation]
  );

  const handleAddToParlay = useCallback(
    (item) => {
      const pickId = item.id;
      if (isInParlay(pickId)) {
        Alert.alert('Already in Slip', 'This prop is already in your parlay.');
        return;
      }
      if (totalPicks >= maxPicks) {
        Alert.alert('Parlay Full', `Maximum ${maxPicks} picks allowed.`);
        return;
      }

      const pick = {
        id: pickId,
        player: item.player,
        prop: item.prop,
        hitRate: item.hitRateL10,
        stats: { l10: { percentage: item.hitRateL10 } },
        game: item.game,
      };

      addPick(pick);
    },
    [addPick, isInParlay, maxPicks, totalPicks]
  );

  const renderItem = useCallback(
    ({ item }) => (
      <PlayerGradeCard
        key={`${item.id}_${selectedPlatform}`}
        {...item}
        hideEV
        onPress={() => handleCardPress(item)}
        onAddToParlay={() => handleAddToParlay(item)}
        inParlay={isInParlay(item.id)}
      />
    ),
    [selectedPlatform, handleCardPress, handleAddToParlay, isInParlay]
  );

  const renderFooter = () => {
    if (!loadingMore) return null;
    return (
      <View style={{ paddingVertical: 20 }}>
        <ActivityIndicator size="small" color={colors.primary} />
      </View>
    );
  };

  const getPlatformLabel = () =>
    DFS_BOOKS.find((b) => b.id === selectedPlatform)?.label || 'PrizePicks';

  return (
    <ScreenWrapper safe backgroundColor={colors.background}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <View style={styles.logoBadge}>
          <Text style={styles.logoText}>DFS</Text>
        </View>
      </View>

      <View style={styles.fixedFilterContainer}>
        <TouchableOpacity
          style={styles.platformDropdown}
          onPress={() => setShowPlatformSheet(true)}
        >
          <LinearGradient colors={['#1E293B', '#0F172A']} style={styles.gradientButton}>
            <View style={styles.dropdownLeft}>
              <Ionicons name="apps" size={16} color={colors.primary} style={{ marginRight: 8 }} />
              <Text style={styles.dropdownText}>{getPlatformLabel()}</Text>
            </View>
            <Ionicons name="chevron-down" size={14} color={colors.primary} />
          </LinearGradient>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />
        }
      >
        <View style={styles.pillsContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.pillsContent}>
            {SPORTS_FILTERS.map((s) => (
              <TouchableOpacity
                key={s.id}
                style={[styles.pill, selectedSport === s.id && styles.pillActive]}
                onPress={() => setSelectedSport(s.id)}
              >
                <Text style={[styles.pillText, selectedSport === s.id && styles.pillTextActive]}>
                  {s.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.infoBanner}>
          <Ionicons name="information-circle" size={16} color={colors.primary} />
          <Text variant="caption" color="muted" style={{ marginLeft: 8, flex: 1 }}>
            Calculations based on {getPlatformLabel()} scoring.
          </Text>
        </View>

        <View style={styles.listContainer}>
          {loading && !refreshing ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={colors.primary} />
              <Text variant="caption" color="muted" style={{ marginTop: 16 }}>
                Loading DFS props...
              </Text>
            </View>
          ) : visibleProps.length === 0 ? (
            <EmptyState variant="noData" title="No DFS Props" />
          ) : (
            <FlatList
              data={visibleProps}
              renderItem={renderItem}
              keyExtractor={(item) => item.id}
              initialNumToRender={5}
              maxToRenderPerBatch={5}
              windowSize={3}
              removeClippedSubviews
              scrollEnabled={false}
              onEndReached={loadMore}
              onEndReachedThreshold={0.5}
              ListFooterComponent={renderFooter}
            />
          )}
        </View>
        <View style={{ height: 120 }} />
      </ScrollView>

      <ActionSheet
        visible={showPlatformSheet}
        onClose={() => setShowPlatformSheet(false)}
        title="Select DFS Platform"
        actions={DFS_BOOKS.map((b) => ({
          label: b.label,
          onPress: () => {
            setSelectedPlatform(b.id);
            setShowPlatformSheet(false);
          },
        }))}
      />
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  header: { padding: 15, alignItems: 'center' },
  logoBadge: { backgroundColor: colors.backgroundTertiary, padding: 8, borderRadius: 8 },
  logoText: { color: colors.primary, fontWeight: 'bold' },
  fixedFilterContainer: { paddingHorizontal: 16, marginBottom: 15, zIndex: 10 },
  platformDropdown: { width: '100%' },
  gradientButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 14,
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  dropdownLeft: { flexDirection: 'row', alignItems: 'center' },
  dropdownText: { color: '#FFF', fontSize: 14, fontWeight: '600' },
  pillsContainer: { marginBottom: 16 },
  pillsContent: { paddingHorizontal: 16 },
  pill: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginRight: 10,
    backgroundColor: 'rgba(30, 41, 59, 0.8)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  pillActive: { backgroundColor: colors.primary + '30', borderColor: colors.primary },
  pillText: { color: colors.textMuted, fontWeight: '600', fontSize: 13 },
  pillTextActive: { color: colors.primary, fontWeight: '800' },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.backgroundSecondary,
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  listContainer: { flex: 1, paddingHorizontal: 16 },
  loadingContainer: { alignItems: 'center', paddingVertical: 60 },
});

export default DFSScreen; 