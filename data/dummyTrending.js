import { dummyPlayers } from './dummyPlayers';
import { dummyProps } from './dummyProps';

const findProp = (id) => dummyProps.find((p) => p.id === id);

export const trendingProps = [
  {
    id: 'trend_lebron_pts',
    player: dummyPlayers[0],
    prop: findProp('prop_lebron_pts')?.prop,
    game: findProp('prop_lebron_pts')?.game,
    hitRate: findProp('prop_lebron_pts')?.stats.hitRate.l10.percentage,
    stats: {
      l5: findProp('prop_lebron_pts')?.stats.hitRate.l5,
      l10: findProp('prop_lebron_pts')?.stats.hitRate.l10,
      l25: findProp('prop_lebron_pts')?.stats.hitRate.l25,
      average: findProp('prop_lebron_pts')?.stats.average,
      differential: findProp('prop_lebron_pts')?.stats.differential,
      trend: 'up',
      isHot: true,
      streakCount: 4,
    },
  },
  {
    id: 'trend_curry_3pm',
    player: dummyPlayers[1],
    prop: findProp('prop_curry_3pm')?.prop,
    game: findProp('prop_curry_3pm')?.game,
    hitRate: findProp('prop_curry_3pm')?.stats.hitRate.l10.percentage,
    stats: {
      l5: findProp('prop_curry_3pm')?.stats.hitRate.l5,
      l10: findProp('prop_curry_3pm')?.stats.hitRate.l10,
      l25: findProp('prop_curry_3pm')?.stats.hitRate.l25,
      average: findProp('prop_curry_3pm')?.stats.average,
      differential: findProp('prop_curry_3pm')?.stats.differential,
      trend: 'up',
      isHot: true,
      streakCount: 3,
    },
  },
  {
    id: 'trend_jokic_ast',
    player: dummyPlayers[2],
    prop: findProp('prop_jokic_ast')?.prop,
    game: findProp('prop_jokic_ast')?.game,
    hitRate: findProp('prop_jokic_ast')?.stats.hitRate.l10.percentage,
    stats: {
      l5: findProp('prop_jokic_ast')?.stats.hitRate.l5,
      l10: findProp('prop_jokic_ast')?.stats.hitRate.l10,
      l25: findProp('prop_jokic_ast')?.stats.hitRate.l25,
      average: findProp('prop_jokic_ast')?.stats.average,
      differential: findProp('prop_jokic_ast')?.stats.differential,
      trend: 'neutral',
      isHot: false,
      streakCount: 1,
    },
  },
];

export const hotStreaks = [
  {
    id: 'hs_lebron_pts',
    player: dummyPlayers[0],
    streakCount: 6,
    propType: 'Points',
    line: 25.5,
    hitRate: 85,
    average: 28.4,
  },
  {
    id: 'hs_curry_3pm',
    player: dummyPlayers[1],
    streakCount: 5,
    propType: '3PM',
    line: 4.5,
    hitRate: 78,
    average: 5.1,
  },
  {
    id: 'hs_jokic_ast',
    player: dummyPlayers[2],
    streakCount: 4,
    propType: 'Assists',
    line: 8.5,
    hitRate: 80,
    average: 8.9,
  },
];

export default {
  trendingProps,
  hotStreaks,
}; 