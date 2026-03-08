import { dummyPlayers } from './dummyPlayers';

export const dummySuggestedParlays = [
  {
    id: 'sugg_high_confidence',
    category: 'High Confidence',
    categoryIcon: 'shield-checkmark',
    categoryColor: '#10B981',
    confidence: 4.5, // out of 5
    combinedHitRate: 72,
    picks: [
      {
        id: 'sugg1_lebron_pts',
        player: dummyPlayers[0],
        prop: { type: 'Points', overUnder: 'Over', line: 25.5 },
        hitRate: 80,
      },
      {
        id: 'sugg1_curry_3pm',
        player: dummyPlayers[1],
        prop: { type: '3-Pointers', overUnder: 'Over', line: 4.5 },
        hitRate: 75,
      },
      {
        id: 'sugg1_jokic_ast',
        player: dummyPlayers[2],
        prop: { type: 'Assists', overUnder: 'Over', line: 8.5 },
        hitRate: 78,
      },
    ],
  },
  {
    id: 'sugg_balanced',
    category: 'Balanced',
    categoryIcon: 'scale',
    categoryColor: '#F59E0B',
    confidence: 3.5,
    combinedHitRate: 65,
    picks: [
      {
        id: 'sugg2_giannis_pts',
        player: dummyPlayers[3],
        prop: { type: 'Points', overUnder: 'Over', line: 27.5 },
        hitRate: 70,
      },
      {
        id: 'sugg2_tatum_reb',
        player: dummyPlayers[4],
        prop: { type: 'Rebounds', overUnder: 'Over', line: 8.5 },
        hitRate: 68,
      },
    ],
  },
];

export const dummySavedParlays = [
  {
    id: 'saved_1',
    name: 'Lakers vs Warriors Points',
    createdAt: '2024-01-25T18:00:00Z',
    picks: [
      {
        id: 'saved1_lebron_pts',
        player: dummyPlayers[0],
        prop: { type: 'Points', overUnder: 'Over', line: 25.5 },
        hitRate: 80,
      },
      {
        id: 'saved1_curry_pts',
        player: dummyPlayers[1],
        prop: { type: 'Points', overUnder: 'Over', line: 27.5 },
        hitRate: 70,
      },
    ],
  },
];

export default {
  dummySuggestedParlays,
  dummySavedParlays,
}; 