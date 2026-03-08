import React, {
  createContext,
  useState,
  useEffect,
  useMemo,
  useCallback,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS, LIMITS } from '../constants/config';

export const ParlayContext = createContext({
  picks: [],
  maxPicks: LIMITS.MAX_PARLAY_PICKS,
  addPick: () => {},
  removePick: () => {},
  clearParlay: () => {},
  setParlay: () => {},
  isInParlay: () => false,
  combinedHitRate: 0,
});

const calculateCombinedHitRate = (picks = []) => {
  if (!picks.length) return 0;
  const combined = picks.reduce((acc, pick) => {
    const rate = (pick.hitRate || pick.stats?.l10?.percentage || 50) / 100;
    return acc * rate;
  }, 1);
  return Math.round(combined * 100);
};

export const ParlayProvider = ({ children }) => {
  const [picks, setPicks] = useState([]);
  const maxPicks = LIMITS.MAX_PARLAY_PICKS || 10;

  useEffect(() => {
    const loadParlay = async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEYS.CURRENT_PARLAY);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) {
            setPicks(parsed);
          }
        }
      } catch (error) {
        // fail silently
      }
    };
    loadParlay();
  }, []);

  const persistParlay = useCallback(async (nextPicks) => {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEYS.CURRENT_PARLAY,
        JSON.stringify(nextPicks)
      );
    } catch (error) {
      // fail silently
    }
  }, []);

  const setParlay = useCallback(
    (nextPicks) => {
      setPicks(nextPicks);
      persistParlay(nextPicks);
    },
    [persistParlay]
  );

  const addPick = useCallback(
    (pick) => {
      setPicks((prev) => {
        if (!pick) return prev;
        if (prev.some((p) => p.id === pick.id)) {
          return prev;
        }
        if (prev.length >= maxPicks) {
          return prev;
        }
        const next = [...prev, pick];
        persistParlay(next);
        return next;
      });
    },
    [maxPicks, persistParlay]
  );

  const removePick = useCallback(
    (idOrPredicate) => {
      setPicks((prev) => {
        let next;
        if (typeof idOrPredicate === 'function') {
          next = prev.filter((p, i) => !idOrPredicate(p, i));
        } else {
          next = prev.filter((p) => p.id !== idOrPredicate);
        }
        persistParlay(next);
        return next;
      });
    },
    [persistParlay]
  );

  const clearParlay = useCallback(() => {
    setPicks([]);
    persistParlay([]);
  }, [persistParlay]);

  const isInParlay = useCallback(
    (id) => !!picks.find((p) => p.id === id),
    [picks]
  );

  // Memoize calc to avoid re-run on every render
  const combinedHitRate = useMemo(
    () => calculateCombinedHitRate(picks),
    [picks]
  );

  // Memoize the value object so consumers don't re-render unless picks change
  const value = useMemo(
    () => ({
      picks,
      maxPicks,
      addPick,
      removePick,
      clearParlay,
      setParlay,
      isInParlay,
      combinedHitRate,
      totalPicks: picks.length,
      hasMinimumPicks: picks.length >= 2,
    }),
    [
      picks,
      maxPicks,
      addPick,
      removePick,
      clearParlay,
      setParlay,
      isInParlay,
      combinedHitRate,
    ]
  );

  return (
    <ParlayContext.Provider value={value}>{children}</ParlayContext.Provider>
  );
}; 