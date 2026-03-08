import React from 'react';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { enableScreens } from 'react-native-screens';

import AuthStack from './AuthStack';
import BottomTabs from './BottomTabs';
import { useAuth } from '../hooks';
import { colors } from '../theme';
import { NAVIGATORS, DETAIL_SCREENS } from '../constants';

import SplashScreen from '../screens/common/SplashScreen';
import NotFoundScreen from '../screens/common/NotFoundScreen';
import PlayerDetailScreen from '../screens/main/PlayerDetailScreen';
import AllTrendingScreen from '../screens/main/AllTrendingScreen';
import PropResearchScreen from '../screens/main/PropResearchScreen'; 

enableScreens();

const RootStack = createNativeStackNavigator();

const navTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.background,
    card: colors.backgroundSecondary,
    primary: colors.primary,
    text: colors.textPrimary,
    border: colors.border,
    notification: colors.secondary,
  },
};

const AppNavigator = () => {
  const { isAuthenticated, initializing } = useAuth();

  if (initializing) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer theme={navTheme}>
      <RootStack.Navigator 
        screenOptions={{ 
          headerShown: false,
          animation: 'simple_push',
          presentation: 'card',
          gestureEnabled: true,
          gestureDirection: 'horizontal',
        }}
      >
        {!isAuthenticated ? (
          <RootStack.Screen name={NAVIGATORS.AUTH_STACK} component={AuthStack} options={{ animationTypeForReplace: 'pop' }} />
        ) : (
          <RootStack.Group>
            <RootStack.Screen name={NAVIGATORS.MAIN_TABS} component={BottomTabs} />
            <RootStack.Screen name={DETAIL_SCREENS.PLAYER_DETAIL} component={PlayerDetailScreen} options={{ animation: 'slide_from_right' }} />
            <RootStack.Screen name={DETAIL_SCREENS.ALL_TRENDING} component={AllTrendingScreen} options={{ animation: 'slide_from_right' }} />
            <RootStack.Screen name={DETAIL_SCREENS.RESEARCH_DETAIL} component={PropResearchScreen} options={{ animation: 'slide_from_right' }} />
          </RootStack.Group>
        )}
        <RootStack.Screen name="NotFound" component={NotFoundScreen} />
      </RootStack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator; 