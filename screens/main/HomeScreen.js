import React, { useState, useEffect, useCallback, useMemo } from 'react';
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
import gradingService from '../../services/gradingService';
import { DETAIL_SCREENS } from '../../constants';
import { colors, spacing } from '../../theme';
import { useParlay } from '../../hooks';

const SPORTS_FILTERS = [
  { id: 'nba', label: 'NBA' },
  { id: 'nfl', label: 'NFL' },
  { id: 'mlb', label: 'MLB' },
  { id: 'nhl', label: 'NHL' },
];

const PAGE_SIZE = 15;

const HomeScreen = () => {
  const navigation = useNavigation();
  const { addPick, maxPicks, isInParlay, totalPicks } = useParlay();

  const [selectedSport, setSelectedSport] = useState('nba');
  const [sortBy, setSortBy] = useState('edge');
  const [showBookSheet, setShowBookSheet] = useState(false);
  const [showSortSheet, setShowSortSheet] = useState(false);
  const [selectedBook, setSelectedBook] = useState('all');
  
  const [allProps, setAllProps] = useState([]);
  const [visibleProps, setVisibleProps] = useState([]);
  const [page, setPage] = useState(1);
  
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [availableBooks, setAvailableBooks] = useState([]);

  
  const safeNumber = (val) => {
    const n = Number(val);
    return Number.isNaN(n) ? 0 : n;
  };

  const parseAmericanOdds = (value) => {
    if (value === null || value === undefined) return null;
    if (typeof value === 'number') return Number.isNaN(value) ? null : value;
    const s = String(value).trim();
    const match = s.match(/^[+-]?\d+/);
    if (!match) return null;
    const num = Number(match[0]);
    return Number.isNaN(num) ? null : num;
  };

  const parsePropDescription = useCallback((desc = '') => {
    if (!desc) return { type: 'Prop', overUnder: 'over', line: '' };
    const lower = desc.toLowerCase();
    const isUnder = lower.includes(' under ');
    const overUnder = isUnder ? 'under' : 'over';
    const tokens = desc.split(' ');
    const last = tokens[tokens.length - 1];
    let line = last;
    if (!Number.isNaN(parseFloat(last))) line = parseFloat(last);
    let typePart = desc;
    const idx = lower.indexOf(isUnder ? ' under ' : ' over ');
    if (idx !== -1) typePart = desc.slice(0, idx).trim();
    else if (tokens.length > 1) typePart = tokens.slice(0, tokens.length - 1).join(' ');
    return { type: typePart || 'Prop', overUnder, line };
  }, []);

  const fetchProps = useCallback(async (forceRefresh = false) => {
    if (!forceRefresh) setLoading(true);
    else setRefreshing(true);

    InteractionManager.runAfterInteractions(async () => {
      try {
        const res = await gradingService.getHomeFeed({ 
          sport: selectedSport,
          limit: 25 // Limit to prevent network error
        });
        const list = Array.isArray(res?.data) ? res.data : [];
        setAllProps(list);
        setVisibleProps(list.slice(0, PAGE_SIZE));
        setPage(1);
        const books = new Set(list.map((i) => i.bestSportsbook).filter(Boolean));
        setAvailableBooks(Array.from(books).sort());
      } catch (error) {
        setAllProps([]);
        setVisibleProps([]);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    });
  }, [selectedSport]);

  useEffect(() => {
    fetchProps(false);
  }, [selectedSport, fetchProps]);

  const onRefresh = () => {
    fetchProps(true);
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
    }, 50); // Reduced delay
  };

  const processedProps = useMemo(() => {
    let filtered = selectedBook === 'all' ? allProps : allProps.filter((i) => i.bestSportsbook?.toLowerCase() === selectedBook.toLowerCase());
    filtered = filtered.filter((item) => {
      const oddsNum = parseAmericanOdds(item.bestOdds);
      if (oddsNum === null) return false;
      return oddsNum >= -200 && oddsNum <= 200;
    });

    const mapped = filtered.map((item, index) => {
      const { type, overUnder, line } = parsePropDescription(item.propDescription);
      const stats = item.stats || {};
      const details = item.details || {};
      const cleanPlayerId = item.playerID || item.id;
      const h2h = stats.h2h !== undefined ? stats.h2h : undefined;

      return {
        id: item.id ? `${item.id}_${index}` : `prop_${index}`,
        player: {
          id: cleanPlayerId,
          name: item.playerName || 'Unknown',
          team: item.team || '',
          image: item.playerImage || null,
          sport: selectedSport.toUpperCase(),
        },
        prop: { type, overUnder, line: details.line ?? line, odds: item.bestOdds },
        game: { opponent: item.opponent || '' },
        grade: item.grade,
        hitRateL10: item.hitRateImplied,
        hitRateL5: stats.l5,
        hitRateL25: stats.l25,
        hitRateH2H: h2h,
        edgePercent: item.evPercent,
        bookName: item.bestSportsbook,
      };
    });

    if (sortBy === 'edge') {
      mapped.sort((a, b) => safeNumber(b.edgePercent) - safeNumber(a.edgePercent));
    } else if (sortBy === 'hitRate') {
      mapped.sort((a, b) => safeNumber(b.hitRateL10) - safeNumber(a.hitRateL10));
    }

    return mapped.slice(0, page * PAGE_SIZE);
  }, [allProps, page, selectedBook, sortBy, selectedSport, parsePropDescription]);

  const bookOptions = useMemo(() => [
    { label: 'All Books', onPress: () => setSelectedBook('all') },
    ...availableBooks.map((book) => ({
      label: book.charAt(0).toUpperCase() + book.slice(1),
      onPress: () => setSelectedBook(book),
    })),
  ], [availableBooks]);

  const handleCardPress = useCallback((item) => {
    requestAnimationFrame(() =>
      navigation.navigate(DETAIL_SCREENS.PLAYER_DETAIL, {
        player: item.player,
        selectedProp: item.prop,
      })
    );
  }, [navigation]);

  const handleAddToParlay = useCallback((item) => {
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
  }, [addPick, isInParlay, maxPicks, totalPicks]);

  const renderItem = useCallback(({ item }) => (
    <PlayerGradeCard
      key={item.id}
      {...item}
      onPress={() => handleCardPress(item)}
      onAddToParlay={() => handleAddToParlay(item)}
      inParlay={isInParlay(item.id)}
    />
  ), [handleCardPress, handleAddToParlay, isInParlay]);

  const getItemLayout = (data, index) => ({
    length: 240,
    offset: 240 * index,
    index,
  });

  return (
    <ScreenWrapper safe backgroundColor={colors.background}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconButton}>
          <Ionicons name="settings-outline" size={22} color={colors.textMuted} />
        </TouchableOpacity>
        <View style={styles.logoBadge}>
          <Text style={styles.logoText}>CB</Text>
        </View>
        <TouchableOpacity style={styles.iconButton}>
          <Ionicons name="wallet-outline" size={22} color={colors.textMuted} />
        </TouchableOpacity>
      </View>

      <View style={styles.topFilterRow}>
        <TouchableOpacity style={styles.bookDropdown} onPress={() => setShowBookSheet(true)}>
          <LinearGradient colors={['#1E293B', '#0F172A']} style={styles.gradientButton}>
            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
              <Ionicons name="book" size={16} color={colors.primary} style={{ marginRight: 8 }} />
              <Text style={styles.dropdownText} numberOfLines={1}>{selectedBook === 'all' ? 'All Books' : selectedBook}</Text>
            </View>
            <Ionicons name="chevron-down" size={14} color={colors.primary} />
          </LinearGradient>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterSquare} onPress={() => setShowSortSheet(true)}>
          <LinearGradient colors={[colors.primary, '#1D4ED8']} style={styles.filterGradient}>
            <Ionicons name="options" size={20} color="#FFF" />
          </LinearGradient>
        </TouchableOpacity>
      </View>

      <View style={styles.pillsContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.pillsContent}>
          {SPORTS_FILTERS.map((s) => (
            <TouchableOpacity key={s.id} style={[styles.pill, selectedSport === s.id && styles.pillActive]} onPress={() => setSelectedSport(s.id)}>
              <Text style={[styles.pillText, selectedSport === s.id && styles.pillTextActive]}>{s.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.listContainer}>
        {loading && !refreshing ? (
          <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 50 }} />
        ) : processedProps.length === 0 ? (
          <EmptyState variant="noData" title="No Props Available" />
        ) : (
          <FlatList
            data={processedProps}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            initialNumToRender={5} // Render only 5 first
            maxToRenderPerBatch={5} // Batch small chunks
            windowSize={3}          // Keep small window in memory
            removeClippedSubviews={true} // Unmount offscreen items
            getItemLayout={getItemLayout}
            onEndReached={loadMore}
            onEndReachedThreshold={0.5}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
            contentContainerStyle={{ paddingBottom: 100 }}
          />
        )}
      </View>

      <ActionSheet visible={showBookSheet} onClose={() => setShowBookSheet(false)} title="Select Sportsbook" actions={bookOptions} />
      <ActionSheet visible={showSortSheet} onClose={() => setShowSortSheet(false)} title="Sort By" actions={[{ label: 'Best EV (%)', onPress: () => setSortBy('edge') }, { label: 'Hit Rate (Implied %)', onPress: () => setSortBy('hitRate') }]} />
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 15 },
  logoBadge: { backgroundColor: colors.backgroundTertiary, paddingHorizontal: 15, paddingVertical: 6, borderRadius: 12, borderWidth: 1, borderColor: colors.border },
  logoText: { fontSize: 22, fontWeight: '900', color: colors.primary, letterSpacing: 2 },
  iconButton: { padding: 8 },
  topFilterRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, marginBottom: 15 },
  bookDropdown: { flex: 1, marginRight: 15 },
  gradientButton: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 16, borderRadius: 14, justifyContent: 'space-between', borderWidth: 1, borderColor: 'rgba(255,255,255,0.15)' },
  dropdownText: { color: '#FFF', fontSize: 14, fontWeight: '600' },
  filterSquare: { shadowColor: colors.primary, shadowOpacity: 0.4, shadowRadius: 10, elevation: 5 },
  filterGradient: { width: 48, height: 48, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  pillsContainer: { marginBottom: 10 },
  pillsContent: { paddingHorizontal: 16, paddingBottom: 10 },
  pill: { paddingVertical: 10, paddingHorizontal: 22, borderRadius: 20, marginRight: 10, backgroundColor: 'rgba(30, 41, 59, 0.6)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  pillActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  pillText: { color: colors.textMuted, fontWeight: '600', fontSize: 13 },
  pillTextActive: { color: '#FFF', fontWeight: '800' },
  listContainer: { flex: 1, paddingHorizontal: 16 },
});

export default HomeScreen; 