import { SPORT_MAPPING } from '../constants/config';

export const mapSportToApi = (sportId = 'nba') => {
  const key = sportId.toLowerCase();
  return SPORT_MAPPING[key] || SPORT_MAPPING.nba;
};

export const getSupportedSports = () => Object.keys(SPORT_MAPPING);

export const mapApiToSport = ({ sportID, leagueID }) => {
  const entries = Object.entries(SPORT_MAPPING);
  const match = entries.find(
    ([, v]) =>
      v.sportID?.toUpperCase() === String(sportID).toUpperCase() &&
      v.leagueID?.toUpperCase() === String(leagueID).toUpperCase()
  );
  return match ? match[0] : 'nba';
};

export default {
  mapSportToApi,
  getSupportedSports,
  mapApiToSport,
}; 