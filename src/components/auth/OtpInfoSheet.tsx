import React, { useEffect, useRef } from 'react';
import {
  Modal, View, StyleSheet, Animated, Dimensions, Pressable,
} from 'react-native';
import { AppButton, CommonText } from '@/components';
import { CONSTANTS } from '@/constants';
import { AppColors } from '@/theme';

type Props = {
  visible: boolean;
  onClose: () => void;
};

const { height } = Dimensions.get('window');
const {
  VERIFY_SECURITY, OTP_INFO_1, OTP_INFO_2,
  OTP_INFO_3, OTP_INFO_4, OTP_INFO_5, CLOSE
} = CONSTANTS.OTP_SCREEN

const OTP_PointArray = [
  OTP_INFO_1, OTP_INFO_2, OTP_INFO_3, OTP_INFO_4, OTP_INFO_5
]

const OtpInfoSheet = ({ visible, onClose }: Props) => {
  const translateY = useRef(new Animated.Value(height)).current;
  const [isMounted, setIsMounted] = React.useState(visible);

  useEffect(() => {
    if (visible) {
      setIsMounted(true);
      Animated.timing(translateY, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(translateY, {
        toValue: height,
        duration: 250,
        useNativeDriver: true,
      }).start(() => {
        setIsMounted(false);
      });
    }
  }, [visible]);

  if (!isMounted) return null;

  return (
    <Modal transparent visible={isMounted} animationType="none">
      <Pressable style={styles.overlay} onPress={onClose} />
      <Animated.View
        style={[
          styles.sheet,
          { transform: [{ translateY }] },
        ]}>
        {ContentInfo()}
        <AppButton title={CLOSE} variant='secondary' 
        size='large' onPress={onClose} style={styles.closeBtn}/>
      </Animated.View>
    </Modal>
  );
};

export default OtpInfoSheet;

// ================= SUB COMPONENTS =================

const ContentInfo = () => (
  <View style={styles.content}>
    <CommonText color={AppColors.textBlack} size={18}
      style={{ fontWeight: 'bold' }}> {VERIFY_SECURITY} </CommonText>

    {OTP_PointArray.map((item, index) => (
      <CommonText key={index} color={AppColors.textBlack} size={14}> {item} </CommonText>
    ))}
  </View>
);


const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: AppColors.overlayDark,
  },
  content: {
    marginTop: 10,
    flex: 1,
    gap: 15
  },
  sheet: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: '50%',
    backgroundColor: AppColors.cardTitleColor,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 16,
  },
  closeBtn: {
    width: 140,
    backgroundColor: '#000',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 20,
  },
});