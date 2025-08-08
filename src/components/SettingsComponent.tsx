import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';

import { useAppSelector } from '../hooks/useAppSelector.ts';
import { useAppDispatch } from '../hooks/useAppDispatch.ts';
import { setFontSize, themeActions } from '../redux/slices/themeSlice.ts';
import { NotificationComponent, Example } from './index.ts';

const data = [
  { label: 'Arial', value: 'Arial' },
  { label: 'Indie Flower', value: 'IndieFlower' },
  { label: 'Montserrat', value: 'Montserrat' },
];

export const SettingsComponent = () => {
  const { recent } = useAppSelector(state => state.history);
  const { fontSize,fontFamily, backgroundColor, sectionColor, textColor } =
    useAppSelector(state => state.theme);

  const dispatch = useAppDispatch();

  return (
    <View style={styles.settingsBlock}>
      <View style={[styles.textDisplay]}>
        {recent.length > 0 ? (
          <View
            style={[styles.displayBlock, { backgroundColor: sectionColor }]}
          >
            <Text
              style={[
                styles.displayText,
                {
                  color: textColor,
                  fontFamily: fontFamily,
                  fontSize: fontSize
                },
              ]}
            >
              {recent[0].text.slice(0, 6)}...
            </Text>
          </View>
        ) : (
          <View
            style={[styles.displayBlock, { backgroundColor: sectionColor }]}
          >
            <Text
              style={[
                styles.displayText,
                { color: textColor, fontFamily: fontFamily },
              ]}
            >
              Example
            </Text>
          </View>
        )}
      </View>
      <View style={styles.optionBlock}>
        <View style={styles.elementSection}>
          <View style={styles.optionElement}>
            <Text style={styles.text}>Font Family:</Text>
            <Dropdown
              style={styles.dropdown}
              selectedTextStyle={styles.selectedTextStyle}
              containerStyle={styles.dropdownContainer}
              itemTextStyle={styles.text}
              activeColor={sectionColor}
              data={data}
              onChange={item => {
                dispatch(themeActions.setFontFamily(item.value));
              }}
              maxHeight={300}
              labelField="label"
              valueField="value"
              value={fontFamily}
            />
          </View>
          <View style={styles.optionElement}>
            <Text style={styles.text}>Font size</Text>
            <View style={styles.textBlock}>
              <TouchableOpacity
                disabled={fontSize - 1 === 0}
                onPress={() => dispatch(setFontSize(Number(fontSize) - 1))}
              >
                <Text style={[styles.text,styles.textBtn]}>-</Text>
              </TouchableOpacity>
              <Text style={[styles.text,styles.textBtn]}>{fontSize}</Text>
              <TouchableOpacity
                disabled={fontSize === 62}
                onPress={() => dispatch(setFontSize(Number(fontSize) + 1))}
              >
                <Text style={[styles.text,styles.textBtn]}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <View style={styles.optionElement}>
          <Text style={styles.text}>TextColor</Text>
          <Example
            initialColor={textColor}
            containerName="Text Color"
            dispatchAction={color => dispatch(themeActions.setTextColor(color))}
          />
        </View>
        <View style={styles.elementSection}>
          <View style={styles.optionElement}>
            <Text style={styles.text}>BackgroundColor</Text>
            <Example
              initialColor={backgroundColor}
              containerName="Background Color"
              dispatchAction={color =>
                dispatch(themeActions.setBackgroundColor(color))
              }
            />
          </View>
          <View style={styles.optionElement}>
            <Text style={styles.text}>Primary Color</Text>
            <Example
              initialColor={backgroundColor}
              containerName="Primary Color"
              dispatchAction={color =>
                dispatch(themeActions.setPrimaryColor(color))
              }
            />
          </View>
        </View>
        <View style={styles.optionElement}>
          <Text style={styles.text}>Section color</Text>
          <Example
            initialColor={sectionColor}
            containerName="Section color"
            dispatchAction={color =>
              dispatch(themeActions.setSectionColor(color))
            }
          />
        </View>
      </View>
      <View style={styles.optionBlock}>
        <NotificationComponent />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  settingsBlock: {
    flex: 1,
    width: '100%',
    gap: 14,
    marginTop: 10,
  },
  textDisplay: {
    alignItems: 'center',
    marginTop: 6,
    marginBottom: 16,
  },
  displayBlock: {
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 15,
  },
  displayText: {
    fontSize: 34,
  },
  text: {
    color: '#fff',
  },
  textBtn: {
    fontSize: 32,
  },
  textBlock: {
    width: '100%',
    justifyContent: 'space-around',
    flexDirection: 'row',
  },
  optionBlock: {
    flex: 1,
    backgroundColor: '#444444',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  optionElement: {
    flex: 1,
    gap: 15,
    justifyContent: 'space-between',

    paddingVertical: 8,
    marginBottom: 10,

    borderBottomWidth: 1,
    borderColor: '#666',
  },
  elementSection: {
    width: '100%',
    flexDirection: 'row',
    gap: 4,
    marginBottom: 10,
  },
  dropdown: {
    width: '100%',
    height: 30,
  },
  selectedTextStyle: {
    fontSize: 20,
    color: '#ffffff',
  },
  dropdownContainer: {
    backgroundColor: '#666666',
    borderWidth: 0,
  },
});
