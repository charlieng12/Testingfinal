import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Keyboard,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {
  ScreenWrapper,
  SearchBar,
  Text,
  Card,
  Avatar,
  EmptyState,
} from '../../components/common';
import { eventsService, dfsService } from '../../services';
import { DETAIL_SCREENS } from '../../constants';
import { colors, spacing } from '../../theme';
import { PlayerSearchResult } from '../../components/research';

const PropResearchScreen = () => {
  const navigation = useNavigation();
  const [selectedSport, setSelectedSport] = useState('nba');
  const [query, setQuery] = useState('');
  
  const [events, setEvents] = useState([]); 
  const [allPlayers, setAllPlayers] = useState([]); 
  const [loading, setLoading] = useState(true);

  // Fetch Data (Events + DFS)
  const fetchAllData = async () => {
    try {
      setLoading(true);
      
      const eventsData = await eventsService.getUpcomingEvents({
        sport: selectedSport,
        limit: 20,
      });
      const eventList = Array.isArray(eventsData) ? eventsData : eventsData?.data || [];
      setEvents(eventList);

      const dfsData = await dfsService.getDFSProps({
        sport: selectedSport,
        basePlatform: 'prizepicks',
        limit: 300,
      });
      const dfsList = Array.isArray(dfsData?.data) ? dfsData.data : [];

      const extractedPlayers = [];
      const seenIds = new Set();

      const addPlayer = (p, team, image) => {
        const id = p.playerID || p.id;
        const name = p.name || p.playerName || p.firstName + ' ' + p.lastName;
        
        let cleanId = id;
        if (cleanId && cleanId.includes('-')) {
           const match = cleanId.match(/([A-Z]+_[A-Z]+_\d+_[A-Z]+)/);
           if (match) cleanId = match[0];
        }

        if (cleanId && name && !seenIds.has(cleanId)) {
          seenIds.add(cleanId);
          extractedPlayers.push({
            playerID: cleanId,
            name: name,
            team: p.team || team || '',
            image: p.image || image || null,
            sport: selectedSport.toUpperCase(),
          });
        }
      };

      eventList.forEach((event) => {
        if (event.players) {
          const pList = Array.isArray(event.players) ? event.players : Object.values(event.players);
          pList.forEach(p => addPlayer(p, p.team || event.teams?.home));
        }
      });

      dfsList.forEach((p) => {
        addPlayer(p, p.team, p.playerImage);
      });

      setAllPlayers(extractedPlayers);

    } catch (err) {
      console.log('Error fetching search data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, [selectedSport]);

  const searchResults = useMemo(() => {
    if (!query || query.length < 2) return [];
    const q = query.toLowerCase();
    return allPlayers.filter(
      (p) => p.name && p.name.toLowerCase().includes(q)
    );
  }, [query, allPlayers]);

  const handleSearch = (text) => {
    setQuery(text);
  };

  const handleEventPress = (item) => {
    requestAnimationFrame(() => {
      navigation.navigate(DETAIL_SCREENS.PLAYER_DETAIL, { event: item });
    });
  };

  const handlePlayerPress = (player) => {
    Keyboard.dismiss();
    requestAnimationFrame(() => {
      navigation.navigate(DETAIL_SCREENS.PLAYER_DETAIL, {
        player: {
          id: player.playerID,
          name: player.name,
          team: player.team,
          image: player.image,
          sport: selectedSport,
        },
      });
    });
  };

  const renderEventCard = ({ item }) => {
    const awayName = item.teams?.away || 'Away';
    const homeName = item.teams?.home || 'Home';
    const awayLogo = item.awayLogo || item.teams?.awayLogo || null;
    const homeLogo = item.homeLogo || item.teams?.homeLogo || null;

    return (
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => handleEventPress(item)}
      >
        <Card style={styles.eventCard}>
          <Text
            variant="caption"
            color="muted"
            align="center"
            style={{ marginBottom: 15 }}
          >
            {item.leagueID || selectedSport.toUpperCase()} • MATCHUP
          </Text>
          <View style={styles.matchupContainer}>
            <View style={styles.teamBlock}>
              <Avatar
                source={awayLogo ? { uri: awayLogo } : null}
                name={awayName}
                size="medium"
                showBorder
                borderColor={colors.border}
              />
              <View style={styles.nameContainer}>
                <Text variant="h3" align="center" numberOfLines={1} style={styles.teamName}>
                  {awayName}
                </Text>
                <Text variant="caption" color="muted">Away</Text>
              </View>
            </View>
            <Text variant="h2" color="muted" style={styles.vs}>VS</Text>
            <View style={styles.teamBlock}>
              <Avatar
                source={homeLogo ? { uri: homeLogo } : null}
                name={homeName}
                size="medium"
                showBorder
                borderColor={colors.border}
              />
              <View style={styles.nameContainer}>
                <Text variant="h3" align="center" numberOfLines={1} style={styles.teamName}>
                  {homeName}
                </Text>
                <Text variant="caption" color="muted">Home</Text>
              </View>
            </View>
          </View>
        </Card>
      </TouchableOpacity>
    );
  };

  const renderPlayerResult = ({ item }) => (
    <PlayerSearchResult
      player={item}
      onPress={() => handlePlayerPress(item)}
      showStats={false}
    />
  );

  return (
    <ScreenWrapper safe scroll={false} backgroundColor={colors.background}>
      <View style={styles.container}>
        <Text variant="h1">Prop Research</Text>

        <SearchBar
          value={query}
          onChangeText={handleSearch}
          placeholder="Search players or teams..."
          style={{ marginVertical: 15 }}
        />

        <View style={styles.pills}>
          {['nba', 'nfl', 'mlb', 'nhl'].map((s) => (
            <TouchableOpacity
              key={s}
              onPress={() => {
                setSelectedSport(s);
                setQuery('');
              }}
              style={[
                styles.pill,
                selectedSport === s && styles.pillActive,
              ]}
            >
              <Text
                style={{
                  color: selectedSport === s ? '#000' : '#fff',
                  fontWeight: '700',
                }}
              >
                {s.toUpperCase()}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {query.length > 0 ? (
          <View style={{ flex: 1 }}>
            <Text variant="h3" style={{ marginBottom: 10 }}>
              Found {searchResults.length} Players
            </Text>
            {searchResults.length === 0 ? (
              <EmptyState
                variant="noResults"
                title="No players found"
                description={`Try searching for a different player in ${selectedSport.toUpperCase()}.`}
              />
            ) : (
              <FlatList
                data={searchResults}
                renderItem={renderPlayerResult}
                keyExtractor={(item) => item.playerID}
                contentContainerStyle={{ paddingBottom: 100 }}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
              />
            )}
          </View>
        ) : (
          <View style={{ flex: 1 }}>
            <Text variant="h3" style={{ marginBottom: 10 }}>
              Upcoming Games
            </Text>
            {loading ? (
              <ActivityIndicator
                size="large"
                color={colors.primary}
                style={{ marginTop: 50 }}
              />
            ) : (
              <FlatList
                data={events}
                renderItem={renderEventCard}
                keyExtractor={(item, idx) => idx.toString()}
                contentContainerStyle={{ paddingBottom: 100 }}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                  <EmptyState
                    variant="empty"
                    title="No Games Scheduled"
                    description="Check back later for upcoming games."
                  />
                }
              />
            )}
          </View>
        )}
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.md,
    paddingTop: 10,
  },
  pills: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  pill: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.backgroundTertiary,
  },
  pillActive: {
    backgroundColor: colors.primary,
  },
  eventCard: {
    marginBottom: 15,
    padding: 20,
  },
  matchupContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  teamBlock: {
    flex: 1,
    alignItems: 'center',
  },
  nameContainer: {
    marginTop: 10,
    alignItems: 'center',
  },
  teamName: {
    color: '#FFF',
  },
  vs: {
    alignSelf: 'center',
    opacity: 0.3,
    fontWeight: '900',
    marginHorizontal: 10,
    marginTop: -35,
  },
});

export default PropResearchScreen; 