import { AppColors } from '@/theme';
import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';

type Props = {
  visible?: boolean;
  backgroundColor?: string;
};

const Loader: React.FC<Props> = ({
  visible = false,
  backgroundColor = AppColors.overlayDark,
}) => {
  if (!visible) return null;

  return (
    <View style={[styles.overlay, { backgroundColor }]}>
      <ActivityIndicator size='large' color={AppColors.white} />
    </View>
  );
};

export default Loader;

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFill,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
    elevation: 10,
  },
});