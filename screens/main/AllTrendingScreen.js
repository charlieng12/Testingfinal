import React, { useEffect, useState } from 'react';
import { ScreenWrapper } from '../../components/common';
import { TrendingList } from '../../components/home';
import { trendingService } from '../../services';
import { colors, spacing } from '../../theme';

const AllTrendingScreen = () => {
  const [trending, setTrending] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadTrending = async () => {
    setLoading(true);
    try {
      const res = await trendingService.getTrendingProps({
        sport: 'nba',
        useMock: true,
      });
      setTrending(res || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTrending();
  }, []);

  return (
    <ScreenWrapper
      safe
      scroll
      backgroundColor={colors.background}
      contentContainerStyle={{
        paddingTop: spacing.lg,
        paddingHorizontal: spacing.md,
        paddingBottom: spacing.xl,
      }}
    >
      <TrendingList data={trending} loading={loading} />
    </ScreenWrapper>
  );
};

export default AllTrendingScreen; 