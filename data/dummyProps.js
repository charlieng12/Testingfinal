import { dummyPlayers } from './dummyPlayers';

const findPlayer = (id) => dummyPlayers.find((p) => p.id === id);

export const dummyProps = [
  {
    id: 'prop_lebron_pts',
    playerId: 'lebron_james',
    player: findPlayer('lebron_james'),
    sport: 'nba',
    prop: {
      id: 'pts',
      type: 'Points',
      shortLabel: 'PTS',
      line: 25.5,
      overUnder: 'Over',
    },
    stats: {
      lastGames: [28, 32, 24, 30, 27, 35, 22, 29, 31, 26],
      hitRate: {
        l5: { hits: 4, total: 5, percentage: 80 },
        l10: { hits: 8, total: 10, percentage: 80 },
        l25: { hits: 18, total: 25, percentage: 72 },
      },
      average: 28.4,
      differential: 2.9,
      trend: 'up',
      isHot: true,
      streakCount: 4,
    },
    game: {
      opponent: 'GSW',
      time: '7:30 PM',
      date: '2024-02-01',
      isHome: true,
    },
  },
  {
    id: 'prop_curry_3pm',
    playerId: 'stephen_curry',
    player: findPlayer('stephen_curry'),
    sport: 'nba',
    prop: {
      id: '3pm',
      type: '3-Pointers Made',
      shortLabel: '3PM',
      line: 4.5,
      overUnder: 'Over',
    },
    stats: {
      lastGames: [5, 6, 4, 7, 5, 3, 6, 4, 5, 6],
      hitRate: {
        l5: { hits: 4, total: 5, percentage: 80 },
        l10: { hits: 7, total: 10, percentage: 70 },
        l25: { hits: 17, total: 25, percentage: 68 },
      },
      average: 5.1,
      differential: 0.6,
      trend: 'up',
      isHot: true,
      streakCount: 3,
    },
    game: {
      opponent: 'LAL',
      time: '7:30 PM',
      date: '2024-02-01',
      isHome: false,
    },
  },
  {
    id: 'prop_jokic_ast',
    playerId: 'nikola_jokic',
    player: findPlayer('nikola_jokic'),
    sport: 'nba',
    prop: {
      id: 'ast',
      type: 'Assists',
      shortLabel: 'AST',
      line: 8.5,
      overUnder: 'Over',
    },
    stats: {
      lastGames: [9, 10, 7, 11, 8, 9, 6, 10, 9, 8],
      hitRate: {
        l5: { hits: 4, total: 5, percentage: 80 },
        l10: { hits: 7, total: 10, percentage: 70 },
        l25: { hits: 17, total: 25, percentage: 68 },
      },
      average: 8.9,
      differential: 0.4,
      trend: 'neutral',
      isHot: false,
      streakCount: 1,
    },
    game: {
      opponent: 'MIL',
      time: '8:00 PM',
      date: '2024-02-01',
      isHome: true,
    },
  },
];

export default dummyProps; 