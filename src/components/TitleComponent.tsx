import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { HistoryNavigationProps, Routes } from '../screens/routes/routes.ts';
import { useAppSelector } from '../hooks/useAppSelector.ts';
import { isColorLight } from '../interfaces/picker.container.interface.ts';



export const TitleComponent = () => {
  const {backgroundColor, sectionColor,textColor} = useAppSelector(state => state.theme);
  const navigation = useNavigation<HistoryNavigationProps>();

  const headerTintColor = isColorLight(backgroundColor);
  return (
    <View style={styles.titleContainer}>
      <View style={styles.titleBlock}>
        <Text style={[styles.titleText, {color: headerTintColor}]}>BNote</Text>
      </View>
      <TouchableOpacity
        style={[styles.btnBlock, {backgroundColor: sectionColor}]}
        onPress={() => navigation.navigate(Routes.HISTORY)}
      >
        <Image
          style={styles.btnIcon}
          source={require('../../assets/icons/binoculars.png')}
          tintColor={textColor}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  titleContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    marginBottom: 6,
    paddingBottom: 6,
    height: 50,
  },
  titleBlock: {
    alignItems: 'flex-end',
  },
  titleText: {
    fontSize: 24,
    fontWeight: 600,
    color: '#fff',
  },
  btnBlock : {
    position: 'absolute',
    right: 4,
    top: 5,

    width: 40,
    height: 40,
    borderRadius: 14,

    alignItems: 'center',
    justifyContent: 'center',
  },
  btnIcon: {
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
