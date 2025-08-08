import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { useAppSelector } from '../hooks/useAppSelector.ts';
import { useAppDispatch } from '../hooks/useAppDispatch.ts';

import { historyActions } from '../redux/slices/historySlice.ts';

export const HistoryScreen = () => {
  const { history } = useAppSelector(state => state.history);
  const { backgroundColor,fontFamily, sectionColor,textColor, fontSize } = useAppSelector(state => state.theme);
  const dispatch = useAppDispatch();

  const handleRemove = (id:string) => {
    dispatch(historyActions.deleteHistoryItem(id))
  }
  return (
    <ScrollView style={[styles.mainContainer, {backgroundColor: backgroundColor}]}>
      {history
        .map(item => (
          <View key={item.id} style={[styles.listItem, {backgroundColor: sectionColor}]}>
            <View style={styles.listElement}>
              <Text style={[styles.text,{fontFamily:fontFamily,color: textColor, fontSize:fontSize}]}>{item.text}</Text>
            </View>
            <TouchableOpacity onPress={() => handleRemove(item.id)}>
              <Image
                style={styles.image}
                source={require('../../assets/icons/cancel.png')}
                tintColor={textColor}
              />
            </TouchableOpacity>
          </View>
        ))}
    </ScrollView>
  )
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    paddingHorizontal: 4,
  },
  listItem: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    borderRadius: 8,

    paddingHorizontal: 8,
    paddingVertical: 8,
  },
  listElement:{
    width: '90%',
  },
  text: {
    color: '#000',
  },
  image: {
    height: 30,
    width: 30,
  },
});
