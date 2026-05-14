import React from 'react';
import { Text, TextStyle, StyleProp } from 'react-native';
import { AppColors } from '@/theme';

type CommonTextProps = {
  children: React.ReactNode;
  color?: string;
  size?: number;
  style?: StyleProp<TextStyle>;
};

const CommonText: React.FC<CommonTextProps> = ({
  children,
  color = AppColors.accent,
  size = 14,
  style = {},
}) => {
  return (
    <Text
      style={[
        {
          color,
          fontSize: size,
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
};

export default CommonText;