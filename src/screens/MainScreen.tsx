import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { Routes } from './routes/routes.ts';
import { HomeScreen, HistoryScreen } from '../screens';

import { useAppSelector } from '../hooks/useAppSelector.ts';

import { isColorLight } from '../interfaces/picker.container.interface.ts';

const Stack = createNativeStackNavigator();

export const MainScreen = () => {
  const {primaryColor} = useAppSelector((state) => state.theme);

  const headerTintColor = isColorLight(primaryColor);

  return (
    <Stack.Navigator initialRouteName={Routes.HOME}>
      <Stack.Screen
        name={Routes.HOME}
        component={HomeScreen}
        options={{headerShown:false}}
      />
      <Stack.Screen
        name={Routes.HISTORY}
        component={HistoryScreen}
        options={{headerStyle: {
          backgroundColor: primaryColor,
          },
          headerTintColor: headerTintColor,
        }
        }
      />
    </Stack.Navigator>
  )
};
