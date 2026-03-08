import React from 'react';
import { View, StyleSheet } from 'react-native';
import BarChartSection from './BarChartSection';

const PerformanceChart = ({
  games = [],
  line = 0,
  initialRange = 'l10',
  showTabs = true,
  showLegend = true,
  showStats = true,
  height = 180,
  onChartPress, 
  style,
  ...props
}) => {
  return (
    <View style={[styles.container, style]}>
      <BarChartSection
        games={games}
        line={line}
        initialRange={initialRange}
        showTabs={showTabs}
        showLegend={showLegend}
        showStats={showStats}
        height={height}
        onBarPress={onChartPress} 
        {...props}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
});

export default PerformanceChart; 