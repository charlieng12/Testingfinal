import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/main/HomeScreen';
import DFSScreen from '../screens/main/DFSScreen'; 
import CheatSheetScreen from '../screens/main/CheatSheetScreen';
import PropResearchScreen from '../screens/main/PropResearchScreen';
import ParlayBuilderScreen from '../screens/main/ParlayBuilderScreen';
import { CustomTabBar } from '../components/navigation';

const Tab = createBottomTabNavigator();

const BottomTabs = () => {
  return (
    <Tab.Navigator
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
      initialRouteName="HomeTab"
    >
      {/* Tab 1: Home (Main Props with EV) */}
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Home',
        }}
      />
      
      {/* Tab 2: DFS (Same as Home but DFS books only, no EV) */}
      <Tab.Screen
        name="DFSTab"
        component={DFSScreen}
        options={{
          tabBarLabel: 'DFS',
        }}
      />
      
      {/* Tab 3: Cheat Sheet (Leaderboard) */}
      <Tab.Screen
        name="CheatSheetTab"
        component={CheatSheetScreen}
        options={{
          tabBarLabel: 'Cheat Sheet',
        }}
      />
      
      {/* Tab 4: Prop Research */}
      <Tab.Screen
        name="PropResearchTab"
        component={PropResearchScreen}
        options={{
          tabBarLabel: 'Research',
        }}
      />
      
      {/* Tab 5: Parlay Builder */}
      <Tab.Screen
        name="ParlayBuilderTab"
        component={ParlayBuilderScreen}
        options={{
          tabBarLabel: 'Parlay',
        }}
      />
    </Tab.Navigator>
  );
};

export default BottomTabs; 