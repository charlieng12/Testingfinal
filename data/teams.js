export const teams = [
  {
    id: 'LAL',
    name: 'Lakers',
    city: 'Los Angeles',
    fullName: 'Los Angeles Lakers',
    sport: 'nba',
    primaryColor: '#FDB927',
  },
  {
    id: 'GSW',
    name: 'Warriors',
    city: 'Golden State',
    fullName: 'Golden State Warriors',
    sport: 'nba',
    primaryColor: '#FDB927',
  },
  {
    id: 'DEN',
    name: 'Nuggets',
    city: 'Denver',
    fullName: 'Denver Nuggets',
    sport: 'nba',
    primaryColor: '#FFC627',
  },
  {
    id: 'MIL',
    name: 'Bucks',
    city: 'Milwaukee',
    fullName: 'Milwaukee Bucks',
    sport: 'nba',
    primaryColor: '#00471B',
  },
  {
    id: 'BOS',
    name: 'Celtics',
    city: 'Boston',
    fullName: 'Boston Celtics',
    sport: 'nba',
    primaryColor: '#007A33',
  },
];

export const teamMap = teams.reduce((acc, t) => {
  acc[t.id] = t;
  return acc;
}, {});

export default teams; 