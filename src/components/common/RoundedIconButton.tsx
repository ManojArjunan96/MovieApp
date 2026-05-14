import React from 'react';
import {
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  GestureResponderEvent,
} from 'react-native';
import AppIcon from './AppIcon';
import { IconKey } from '@/constants';
import { AppColors } from '@/theme';

type Props = {
  icon: IconKey;
  onPress?: (event: GestureResponderEvent) => void;
  size?: number;
  color?: string;
  style?: ViewStyle;
  disabled?: boolean;
  rounded?: boolean; // 👈 NEW
};

const RoundedIconButton = ({
  icon,
  onPress,
  size = 60,
  color = AppColors.icon_grey_blue,
  style,
  disabled = false,
  rounded = true, // 👈 default true
}: Props) => {
  return (
    <TouchableOpacity
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
      activeOpacity={0.7}
      style={[
        styles.button,
        {
          width: size,
          height: size,
          borderRadius: rounded ? size / 2 : 0,
          backgroundColor: rounded
            ? disabled
              ? AppColors.white_half
              : AppColors.white
            : 'transparent', // 👈 no bg when not rounded
          opacity: disabled ? 0.6 : 1,
        },
        style,
      ]}
    >
      <AppIcon
        name={icon}
        size={rounded ? size * 0.45 : size}
        color={disabled ? AppColors.icon_white : color}
      />
    </TouchableOpacity>
  );
};

export default RoundedIconButton;

const styles = StyleSheet.create({
  button: {
    justifyContent: 'center',
    alignItems: 'center',

    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 5,
  },
});