import React from 'react';
import { View, StyleSheet } from 'react-native';
import AppButton from './AppButton';
import CommonText from './CommonText';
import { AppColors } from '@/theme';

import { useAppNavigation } from '@/hooks';

type Props = {
  buttonTitle: string;
  onPress?: () => void;
  footerText?: string;
  showFooter?: boolean;
};

const BottomSection = ({ buttonTitle, onPress, footerText, showFooter = true, }: Props) => {
  const { goToLogin } = useAppNavigation();

  const handlePress = () => {
    if (onPress) {
      onPress();
    } else {
      goToLogin
    }
  };

  return (
    <View style={styles.container}>
      <AppButton title={buttonTitle} onPress={handlePress} />

      {showFooter && footerText && (
        <CommonText
          color={AppColors.textSecondary}
          style={styles.footerText}
        >
          {footerText}
        </CommonText>
      )}
    </View>
  );
};

export default BottomSection;

const styles = StyleSheet.create({
  container: {
    paddingBottom: 20,
  },
  footerText: {
    marginTop: 15,
    alignSelf: 'center',
  },
});