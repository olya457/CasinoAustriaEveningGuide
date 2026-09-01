import React from 'react';
import {Platform, Text, TouchableOpacity, View} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {GamesScreen} from '../screens/GamesScreen';
import {MapScreen} from '../screens/MapScreen';
import {MyEveningScreen} from '../screens/MyEveningScreen';
import {ParkingScreen} from '../screens/ParkingScreen';
import {ReadyScreen} from '../screens/ReadyScreen';
import {ScheduleScreen} from '../screens/ScheduleScreen';
import {TabParamList} from '../types';

const Tab = createBottomTabNavigator<TabParamList>();

const tabs = {
  Schedule: '🗓️',
  Map: '📍',
  MyEvening: '✨',
  Parking: '🚗',
  Ready: '☑️',
  Games: '🎴',
} as const;

export function MainTabNavigator() {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          position: 'absolute',
          left: 16,
          right: 16,
          bottom: Math.max(insets.bottom, 20) + (Platform.OS === 'android' ? 20 : 0),
          height: 66,
          backgroundColor: 'rgba(10,10,10,0.96)',
          borderRadius: 24,
          borderTopWidth: 0,
          borderWidth: 1,
          borderColor: 'rgba(226,28,35,0.3)',
          shadowColor: '#000000',
          shadowOpacity: 0.35,
          shadowRadius: 18,
          shadowOffset: {width: 0, height: 10},
          elevation: 12,
        },
        tabBarItemStyle: {
          height: 66,
          alignItems: 'center',
          justifyContent: 'center',
        },
        tabBarIconStyle: {
          margin: 0,
        },
        tabBarIcon: ({focused}) => (
          <View
            style={{
              width: focused ? 48 : 42,
              height: focused ? 48 : 42,
              borderRadius: focused ? 24 : 21,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: focused ? '#e21c23' : 'transparent',
              borderWidth: focused ? 1 : 0,
              borderColor: focused ? 'rgba(255,255,255,0.2)' : 'transparent',
              shadowColor: focused ? '#e21c23' : 'transparent',
              shadowOpacity: focused ? 0.45 : 0,
              shadowRadius: focused ? 14 : 0,
              shadowOffset: {width: 0, height: 6},
              elevation: focused ? 8 : 0,
            }}>
            <Text
              style={{
                fontSize: focused ? 22 : 20,
                opacity: focused ? 1 : 0.7,
                transform: [{scale: focused ? 1.04 : 1}],
              }}>
              {tabs[route.name]}
            </Text>
          </View>
        ),
        tabBarButton: props => (
          <TouchableOpacity
            activeOpacity={0.9}
            {...props}
            style={[
              props.style,
              {
                alignItems: 'center',
                justifyContent: 'center',
                paddingHorizontal: 0,
                paddingVertical: 0,
                margin: 0,
              },
            ]}
          />
        ),
      })}>
      <Tab.Screen name="Schedule" component={ScheduleScreen} />
      <Tab.Screen name="Map" component={MapScreen} />
      <Tab.Screen name="MyEvening" component={MyEveningScreen} />
      <Tab.Screen name="Parking" component={ParkingScreen} />
      <Tab.Screen name="Ready" component={ReadyScreen} />
      <Tab.Screen name="Games" component={GamesScreen} />
    </Tab.Navigator>
  );
}
