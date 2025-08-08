import React, { useState } from 'react';
import { View } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';

import type { ColorFormatsObject } from 'reanimated-color-picker';
import ColorPicker, { OpacitySlider, Panel5, PreviewText } from 'reanimated-color-picker';

import { BaseContainer, colorPickerStyle, Divider } from './containers';

import { ColorContainerProps } from '../interfaces/picker.container.interface.ts';


// initial color; one of the grid colors
// const initialColor = '#ad3e00';

export const Example:React.FC<ColorContainerProps> = ({initialColor,containerName,dispatchAction}) => {
  const [resultColor, setResultColor] = useState(initialColor);

  const currentColor = useSharedValue(initialColor);

  // runs on the ui thread on color change
  const onColorChange = (color: ColorFormatsObject) => {
    'worklet';
    currentColor.value = color.hex;
  };

  // runs on the js thread on color pick
  // const onColorPick = (color: ColorFormatsObject) => {
  //   setResultColor(color.hex);
  // };

  return (
    <BaseContainer name={containerName} backgroundColor={currentColor}>
      <View style={colorPickerStyle.pickerContainer}>
        <ColorPicker
          value={resultColor}
          sliderThickness={25}
          thumbSize={24}
          thumbShape='circle'
          onChange={onColorChange}
          onCompleteJS={(color) => {
            setResultColor(color.hex);
            dispatchAction(color.hex);
          }}
          style={colorPickerStyle.picker}
        >
          <Panel5 style={[colorPickerStyle.panelStyle, { borderRadius: 4 }]} />
          <OpacitySlider style={colorPickerStyle.sliderStyle} adaptSpectrum />
          <Divider />
          <PreviewText style={colorPickerStyle.previewTxt} colorFormat='hsla' />
        </ColorPicker>
      </View>
    </BaseContainer>
  );
}
