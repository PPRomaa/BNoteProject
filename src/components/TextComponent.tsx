import {
  Image,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { useState } from 'react';
import { useAppDispatch } from '../hooks/useAppDispatch.ts';

import { historyActions } from '../redux/slices/historySlice.ts';
import { useAppSelector } from '../hooks/useAppSelector.ts';

export const TextComponent = () => {
  const [text, setText] = useState<string>('');
  const { sectionColor, textColor } = useAppSelector(state => state.theme);
  const id = Date.now().toString();
  const dispatch = useAppDispatch();

  const handleChange = (newText: string) => {
    setText(newText);
  };
  const handleAdd = () => {
    const cleaned = text.replace(/\s/g, '');

    if (cleaned.length > 0 && text !== '') {
      dispatch(historyActions.saveToStack({ id, text }));
      dispatch(historyActions.saveToRecent({ id, text }));
      setText('');
    }
  };
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={10}
    >
    <View style={styles.inputWrapper}>
      <View style={[styles.inputContainer]}>
        <TextInput
          style={styles.textInput}
          textAlignVertical={'top'}
          onChangeText={handleChange}
          value={text}
          placeholder="..."
        />
        {text.length > 0 && (
          <TouchableOpacity style={styles.btn} onPress={() => setText('')}>
            <Image
              style={styles.saveIcon}
              source={require('../../assets/icons/unavailable.png')}
            />
          </TouchableOpacity>
        )}
      </View>
      <TouchableOpacity style={[styles.saveBtn, {backgroundColor: sectionColor}]} onPress={handleAdd}>
        <Image
          style={styles.saveIcon}
          source={require('../../assets/icons/done.png')}
          tintColor={textColor}
        />
      </TouchableOpacity>
    </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  inputWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: 12,
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  inputContainer: {
    flex: 1,
    height: 50,
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',

    paddingTop: 6,
    paddingBottom: 6,
    marginRight: 6,

    borderWidth: 1,
    borderRadius: 14,
    borderColor: '#000000',
    backgroundColor: '#fff',
  },
  textInput: {
    width: '85%',
    height: '100%',
    paddingLeft: 16,
  },
  btn:{
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveBtn: {
    width: 50,
    height: 50,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveIcon: {
    width: '60%',
    height: '60%',
  },
});
