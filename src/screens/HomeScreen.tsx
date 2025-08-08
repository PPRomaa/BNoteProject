import { SafeAreaView, StyleSheet } from 'react-native';
import { useAppSelector } from '../hooks/useAppSelector.ts';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { ListComponent, TextComponent, TitleComponent } from '../components';


export const HomeScreen = () => {
  const {backgroundColor} = useAppSelector((state) => state.theme);

  return (
    <SafeAreaView style={[styles.mainContainer, {backgroundColor: backgroundColor}]}>
      <TitleComponent/>
      <TextComponent />
      <GestureHandlerRootView style={styles.listContainer}>
      <ListComponent />
      </GestureHandlerRootView>
    </SafeAreaView>
  )
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  listContainer: {
    flex: 1,
    paddingHorizontal: 4,
  }
});
