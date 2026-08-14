import React from 'react';
import {NavigationContainer, DefaultTheme} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {MainTabNavigator} from './MainTabNavigator';
import {EventDetailsScreen} from '../screens/EventDetailsScreen';
import {GameDetailsScreen} from '../screens/GameDetailsScreen';
import {OnboardingScreen} from '../screens/OnboardingScreen';
import {SplashScreen} from '../screens/SplashScreen';
import {UpcomingEventsScreen} from '../screens/UpcomingEventsScreen';
import {VenueDetailsScreen} from '../screens/VenueDetailsScreen';
import {RootStackParamList} from '../types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#050505',
    card: '#050505',
    text: '#ffffff',
    border: '#141414',
    primary: '#e21c23',
    notification: '#e21c23',
  },
};

export function AppNavigator() {
  return (
    <NavigationContainer theme={theme}>
      <Stack.Navigator screenOptions={{headerShown: false, animation: 'fade'}}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="MainTabs" component={MainTabNavigator} />
        <Stack.Screen name="EventDetails" component={EventDetailsScreen} />
        <Stack.Screen name="UpcomingEvents" component={UpcomingEventsScreen} />
        <Stack.Screen name="VenueDetails" component={VenueDetailsScreen} />
        <Stack.Screen name="GameDetails" component={GameDetailsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
