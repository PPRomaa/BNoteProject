import { CompositeNavigationProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export enum Routes {
  MAIN = 'Main',
  OPTIONS = 'Options',
  HOME = 'Home',
  HISTORY = 'History',
}

export type MainScreenParams = {[Routes.HOME]: undefined};

export type HistoryParams = {
  [Routes.HISTORY]?: {};
};

export type HistoryNavigationProps = CompositeNavigationProp<
  NativeStackNavigationProp<MainScreenParams, Routes.HOME>,
  CompositeNavigationProp<
    NativeStackNavigationProp<MainScreenParams, Routes.HOME>,
    NativeStackNavigationProp<HistoryParams, Routes.HISTORY>
  >
>;
