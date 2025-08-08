import { Image, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { Routes } from '../screens/routes/routes.ts';
import { MainScreen, OptionScreen } from '../screens';

import { useAppSelector } from '../hooks/useAppSelector.ts';
import { isColorLight } from '../interfaces/picker.container.interface.ts';

const Tabs = createBottomTabNavigator();

export const TabNavigation = () => {
  const {primaryColor} = useAppSelector(state => state.theme);

  const headerTintColor = isColorLight(primaryColor);

  return (
    <Tabs.Navigator
      initialRouteName={Routes.MAIN}
      screenOptions={{
        tabBarStyle: {
          backgroundColor: `${primaryColor}`,
          borderTopWidth: 0,
          elevation: 0,
          shadowOpacity: 0,
        },
      }}
    >
      <Tabs.Screen
        name={Routes.MAIN}
        component={MainScreen}
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) => {
            return (
              <Image
                source={require('../../assets/icons/home.png')}
                style={{
                  width: 24,
                  height: 24,
                  tintColor: focused ? `${headerTintColor}` : '#999',
                }}
              />
            );
          },
          tabBarLabel: ({ focused }) => (
            <Text
              style={{
                color: focused ? `${headerTintColor}` : 'gray',
                fontSize: 10,
                fontWeight: 600,
              }}
            >
              {Routes.MAIN.toUpperCase()}
            </Text>
          ),
        }}
      />
      <Tabs.Screen
        name={Routes.OPTIONS}
        component={OptionScreen}
        options={{
          headerStyle: {
            backgroundColor: `${primaryColor}`,
          },
          headerTintColor: `${headerTintColor}`,
          tabBarIcon: ({ focused }) => {
            return (
              <Image
                source={require('../../assets/icons/settings.png')}
                style={{
                  width: 24,
                  height: 24,
                  tintColor: focused ?  `${headerTintColor}` : '#999',
                }}
              />
            );
          },
          tabBarLabel: ({ focused }) => (
            <Text
              style={{
                color: focused ?  `${headerTintColor}` : 'gray',
                fontSize: 10,
                fontWeight: 600,
              }}
            >
              {Routes.OPTIONS.toUpperCase()}
            </Text>
          ),
        }}
      />
    </Tabs.Navigator>
  );
};
