import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Alert,
} from 'react-native';

import { useAppSelector } from '../hooks/useAppSelector.ts';
import { useAppDispatch } from '../hooks/useAppDispatch.ts';

import { historyActions } from '../redux/slices/historySlice.ts';
import DraggableFlatList from 'react-native-draggable-flatlist';

export const ListComponent = () => {
  const { recent } = useAppSelector(state => state.history);
  const { fontFamily, sectionColor, textColor, fontSize } = useAppSelector(state => state.theme);
  const dispatch = useAppDispatch();

  const handleRemove = (id: string) => {
    dispatch(historyActions.deleteRecentItem(id));
  };
  const handleEdit = (id: string, currentText: string) => {
    Alert.prompt(
      'Edit Item',
      'Change the text:',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Save',
          onPress: (newText: any) => {
            if (newText && newText.trim()) {
              dispatch(historyActions.editRecentItem({ id, newText }));
            }
          },
        },
      ],
      'plain-text',
      currentText,
    );
  };

  const handleDragEnd = ({ data }: { data: typeof recent }) => {
    dispatch(historyActions.reorderItems(data));
  };

  return (
    <DraggableFlatList
      data={[...recent]}
      keyExtractor={item => item.id}
      onDragEnd={handleDragEnd}
      renderItem={({ item, drag, isActive }) => (
        <TouchableOpacity
          style={[styles.listItem, { backgroundColor: sectionColor }]}
          onLongPress={drag}
          disabled={isActive}
        >
          <View style={styles.listElement}>
            <Text style={[styles.text, { fontFamily, color: textColor, fontSize }]}>
              {item.text}
            </Text>
          </View>
          <View style={styles.buttons}>
            <TouchableOpacity onPress={() => handleEdit(item.id, item.text)}>
              <Image
                style={styles.image}
                source={require('../../assets/icons/edit.png')}
                tintColor={textColor}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handleRemove(item.id)}>
              <Image
                style={styles.image}
                source={require('../../assets/icons/cancel.png')}
                tintColor={textColor}
              />
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      )}
    />
  );
};

const styles = StyleSheet.create({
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
    width: '80%',
  },
  text: {
    color: '#000',
  },
  buttons: {
    flexDirection: 'row',
    gap: 10,
  },
  image: {
    height: 30,
    width: 30,
  },
});
