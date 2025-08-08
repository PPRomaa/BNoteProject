import React from 'react';
import { SharedValue } from 'react-native-reanimated';

export type BaseContainerProps = {
  name: string;
  children: React.ReactNode;
  backgroundColor?: SharedValue<string>;
};

export type ColorContainerProps = {
  initialColor: string;
  containerName: string;
  dispatchAction: (color: string) => void;
}

export function isColorLight(hex: string): string {
  const color = hex.replace('#', '');
  const r = parseInt(color.substring(0, 2), 16);
  const g = parseInt(color.substring(2, 4), 16);
  const b = parseInt(color.substring(4, 6), 16);

  const brightness = (r * 299 + g * 587 + b * 114) / 1000;

  return brightness > 186 ? '#000000' : '#ffffff';
}
