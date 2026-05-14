import { AppColors } from '@/theme';
import React, { useEffect, useState, useRef } from 'react';

import { Text, StyleSheet, Animated } from 'react-native';

let showToastRef: any;

export const showToast = (message: string) => {
  if (!showToastRef) {
    console.warn('Toast not initialized yet');
    return;
  }
  showToastRef(message);
};

export default function CommonToast() {
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState('');
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    let hideTimeout: any;

    showToastRef = (msg: string) => {
      setMessage(msg);
      setVisible(true);

      opacity.setValue(0);

      Animated.timing(opacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();

      if (hideTimeout) clearTimeout(hideTimeout);

      hideTimeout = setTimeout(() => {
        Animated.timing(opacity, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }).start(() => setVisible(false));
      }, 2500);
    };
  }, [opacity]);

  if (!visible) return null;

  return (
    <Animated.View
      pointerEvents="none"
      style={[styles.toast, { opacity }]}>
      <Text style={styles.text}>{message}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    bottom: 50,
    alignSelf: 'center',
    backgroundColor: AppColors.toast_BG_Color,
    padding: 12,
    borderRadius: 16,
    zIndex: 9999,
    elevation: 9999,
  },
  text: {
    color: AppColors.white,
    fontSize: 14,
    fontWeight: '600'
  },
});