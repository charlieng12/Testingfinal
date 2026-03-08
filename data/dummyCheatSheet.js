import { dummyProps } from './dummyProps';
import { dummyPlayers } from './dummyPlayers';

const makeCheatItem = (propId, overrides = {}) => {
  const p = dummyProps.find((x) => x.id === propId);
  if (!p) return null;
  return {
    id: `cs_${propId}`,
    player: p.player,
    prop: p.prop,
    hitRate: p.stats.hitRate.l10.percentage,
    stats: {
      l5: p.stats.hitRate.l5,
      l10: p.stats.hitRate.l10,
      l25: p.stats.hitRate.l25,
      average: p.stats.average,
      differential: p.stats.differential,
    },
    ...overrides,
  };
};

export const bestOvers = [
  makeCheatItem('prop_lebron_pts'),
  makeCheatItem('prop_curry_3pm'),
  makeCheatItem('prop_jokic_ast'),
].filter(Boolean);

export const bestUnders = [
  {
    id: 'cs_giannis_pts_under',
    player: dummyPlayers[3],
    prop: {
      id: 'pts',
      type: 'Points',
      shortLabel: 'PTS',
      line: 29.5,
      overUnder: 'Under',
    },
    hitRate: 76,
    stats: {
      l5: { hits: 4, total: 5, percentage: 80 },
      l10: { hits: 7, total: 10, percentage: 70 },
      l25: { hits: 18, total: 25, percentage: 72 },
      average: 27.1,
      differential: -2.4,
    },
  },
  {
    id: 'cs_tatum_reb_under',
    player: dummyPlayers[4],
    prop: {
      id: 'reb',
      type: 'Rebounds',
      shortLabel: 'REB',
      line: 8.5,
      overUnder: 'Under',
    },
    hitRate: 74,
    stats: {
      l5: { hits: 3, total: 5, percentage: 60 },
      l10: { hits: 7, total: 10, percentage: 70 },
      l25: { hits: 17, total: 25, percentage: 68 },
      average: 7.2,
      differential: -1.3,
    },
  },
];

export const propsToAvoid = [
  {
    id: 'avoid_lebron_ast',
    player: dummyPlayers[0],
    prop: {
      id: 'ast',
      type: 'Assists',
      shortLabel: 'AST',
      line: 8.5,
      overUnder: 'Over',
    },
    hitRate: 42,
    stats: {
      l10: { hits: 4, total: 10, percentage: 40 },
    },
  },
  {
    id: 'avoid_curry_pts_under',
    player: dummyPlayers[1],
    prop: {
      id: 'pts',
      type: 'Points',
      shortLabel: 'PTS',
      line: 29.5,
      overUnder: 'Under',
    },
    hitRate: 38,
    stats: {
      l10: { hits: 3, total: 10, percentage: 30 },
    },
  },
];

export default {
  bestOvers,
  bestUnders,
  propsToAvoid,
}; 