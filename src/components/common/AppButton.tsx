import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { AppColors } from '@/theme';
import { BUTTON_CONFIG } from '@/constants';

export type ButtonVariant =
  typeof BUTTON_CONFIG.variants[keyof typeof BUTTON_CONFIG.variants];
export type ButtonSize =
  typeof BUTTON_CONFIG.sizes[keyof typeof BUTTON_CONFIG.sizes];

interface ButtonProps {
  title: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

const AppButton = ({
  title,
  onPress,
  variant = 'primary',
  size = 'large',
  loading = false,
  disabled = false,
  fullWidth = true,
  style,
  textStyle,
}: ButtonProps) => {
  const currentVariant = VARIANTS[variant];

  return (
    <TouchableOpacity
      style={[
        styles.button,
        currentVariant.container,
        sizeStyles[size],
        fullWidth && styles.fullWidth,
        disabled && styles.disabled,
        style,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
    >
      {loading ? (
        <ActivityIndicator color={currentVariant.text.color} />
      ) : (
        <Text
          style={[
            styles.text,
            currentVariant.text,
            textSizeStyles[size],
            textStyle,
          ]}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

export default AppButton;

const VARIANTS = {
  primary: {
    container: { backgroundColor: AppColors.white },
    text: { color: AppColors.textBlack },
  },
  secondary: {
    container: { backgroundColor: '#555' },
    text: { color: '#fff' },
  },
  outline: {
    container: {
      borderWidth: 1,
      borderColor: AppColors.accent,
    },
    text: { color: AppColors.accent },
  },
  danger: {
    container: { backgroundColor: '#e53935' },
    text: { color: '#fff' },
  },
  border: {
    container: {
      borderWidth: 1,
      borderColor: '#ccc',
    },
    text: { color: '#333' },
  },
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: '600',
  },
  disabled: {
    opacity: 0.5,
  },
  fullWidth: {
    width: '100%',
  },
});

const sizeStyles = StyleSheet.create({
  large: {
    paddingVertical: 14,
    paddingHorizontal: 24,
  },
  medium: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    minWidth: 90,
  },
  small: {
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
});

const textSizeStyles = StyleSheet.create({
  large: {
    fontSize: 16,
  },
  medium: {
    fontSize: 14,
  },
  small: {
    fontSize: 13,
  },
});