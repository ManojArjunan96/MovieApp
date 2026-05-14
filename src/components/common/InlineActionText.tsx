import React from 'react';
import { Text, StyleSheet, StyleProp, TextStyle } from 'react-native';
import CommonText from './CommonText';
import { AppColors } from '@/theme';

type Props = {
  text?: string;
  actionText?: string;
  onPress: () => void;

  textStyle?: StyleProp<TextStyle>;
  actionStyle?: StyleProp<TextStyle>;
};

const InlineActionText: React.FC<Props> = ({
  text,
  actionText,
  onPress,
  textStyle,
  actionStyle,
}) => {
  return (
    <CommonText style={[styles.text, textStyle]}>
      {text}{' '}
      <Text style={[styles.action, actionStyle]} onPress={onPress}>
        {actionText}
      </Text>
    </CommonText>
  );
};

export default InlineActionText;

const styles = StyleSheet.create({
  text: {
    
  },
  action: {
    color: AppColors.textPrimary,  
    fontSize: 16,            
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});