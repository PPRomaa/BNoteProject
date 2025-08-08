import { ScrollView, StyleSheet } from 'react-native';

import { InformationComponent, SettingsComponent } from '../components';
import { useAppSelector } from '../hooks/useAppSelector.ts';

export const OptionScreen = () => {
  const {backgroundColor} = useAppSelector((state) => state.theme);

  return (
    <ScrollView style={[styles.optionContainer, {backgroundColor: backgroundColor}]}>
      <SettingsComponent/>
      <InformationComponent/>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  optionContainer: {
    flex: 1,
  }
})
