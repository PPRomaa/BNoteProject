import { NavigationContainer } from '@react-navigation/native';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';

import 'react-native-reanimated';
import 'react-native-gesture-handler';

import { TabNavigation } from './src/context/TabNavigation.tsx';
import { persistor, store } from './src/redux/store.ts';


function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <NavigationContainer>
          <TabNavigation />
        </NavigationContainer>
      </PersistGate>
    </Provider>
  );
}

export default App;
