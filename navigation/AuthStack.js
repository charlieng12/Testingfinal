import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import OnboardingScreen from '../screens/auth/OnboardingScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import SignUpScreen from '../screens/auth/SignUpScreen';
import ForgotPasswordScreen from '../screens/auth/ForgotPasswordScreen';

import { AUTH_SCREENS } from '../constants';

const Stack = createNativeStackNavigator();

const AuthStack = () => {
  return (
    <Stack.Navigator
      initialRouteName={AUTH_SCREENS.ONBOARDING}
      screenOptions={{
        headerShown: false,
        animation: 'fade',
      }}
    >
      <Stack.Screen
        name={AUTH_SCREENS.ONBOARDING}
        component={OnboardingScreen}
      />
      <Stack.Screen
        name={AUTH_SCREENS.LOGIN}
        component={LoginScreen}
      />
      <Stack.Screen
        name={AUTH_SCREENS.SIGN_UP}
        component={SignUpScreen}
      />
      <Stack.Screen
        name={AUTH_SCREENS.FORGOT_PASSWORD}
        component={ForgotPasswordScreen}
      />
    </Stack.Navigator>
  );
};

export default AuthStack; 