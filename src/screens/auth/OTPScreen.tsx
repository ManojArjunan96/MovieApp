import React, { useEffect, useRef, useState, useMemo } from 'react';
import {
  View, StyleSheet,
  TextInput, Pressable, Text,
  Keyboard, Alert,
  Button
} from 'react-native';

import {
  Header, TitleBlock, Loader, RoundedIconButton,
  OTPInfoSheet, InlineActionText,
  AppIcon
} from '@/components';

import { BlackLayout } from '@/layouts';
import { AppColors } from '@/theme';
import { useAppNavigation } from '@/hooks/useAppNavigation';
import { CONSTANTS, ICON_KEYS } from '@/constants';

// ================= CONSTANTS =================
const OTP_LENGTH = 6;
const RESEND_TIME = 30;

const OTP_CONST = CONSTANTS.OTP_SCREEN;
const COMMON_CONST = CONSTANTS.MOBILE_NUMBER_SCREEN;
const {
  SUCCESS, SUCCESS_MSGE_SIGN_IN, OK
} = CONSTANTS.COMMON;

// ================= COMPONENT =================
export default function OTPScreen() {
  const { goToLogin, goToChooseInterestScreen } = useAppNavigation();
  const [showInfo, setShowInfo] = useState(false);

  // ================= STATE =================
  const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const [timer, setTimer] = useState(RESEND_TIME);
  const [loading, setLoading] = useState(false);

  const inputsRef = useRef<Array<TextInput | null>>([]);

  // ================= DERIVED =================
  const isOtpComplete = useMemo(
    () => otp.every((digit) => digit !== ''),
    [otp]
  );

  const formattedTime = useMemo(
    () => `00:${timer.toString().padStart(2, '0')}`,
    [timer]
  );

  // ================= EFFECTS =================
  useEffect(() => {
    if (timer === 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  // ================= HANDLERS =================
  const handleChange = (text: string, index: number) => {
    if (!/^[0-9]?$/.test(text)) return;

    const updated = [...otp];
    updated[index] = text;
    setOtp(updated);

    // move forward
    if (text && index < OTP_LENGTH - 1) {
      inputsRef.current[index + 1]?.focus();
    }

    // auto submit
    // if (index === OTP_LENGTH - 1 && text) {
    //   const code = updated.join('');
    //   if (code.length === OTP_LENGTH) handleSubmit(code);
    // }
  };

  const handleBackspace = (key: string, index: number) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleSubmit = (code?: string) => {
    const finalCode = code ?? otp.join('');

    if (finalCode.length !== OTP_LENGTH) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Alert.alert(
        SUCCESS,
        SUCCESS_MSGE_SIGN_IN,
        [{ text: OK, onPress: goToChooseInterestScreen }],
        { cancelable: false }
      );
    }, 1500);
  };

  const handleResend = () => {
    setTimer(RESEND_TIME);
  };

  // ================= UI =================
  return (
    <Pressable
      style={styles.root}
      onPress={Keyboard.dismiss}
      disabled={loading}
    >
      <Loader visible={loading} />
      <BlackLayout style={styles.container}>

        <Header backRounded rightComponent={
          <RoundedIconButton
            icon={ICON_KEYS.INFO_ICON}
            size={40}
            color={AppColors.accent}
            rounded={false}
            onPress={() => setShowInfo(true)} />
        } />

        <View style={styles.content}>
          <TitleBlock
            title={OTP_CONST.TITLE}
            subtitle={OTP_CONST.SUBTITLE}
          />

          <View style={styles.otpContainer}>
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => void (inputsRef.current[index] = ref)}
                value={digit}
                onChangeText={(text) => handleChange(text, index)}
                onKeyPress={({ nativeEvent }) =>
                  handleBackspace(nativeEvent.key, index)
                }
                keyboardType="number-pad"
                maxLength={1}
                style={[
                  styles.otpBox,
                  digit && styles.filledBox,
                ]}
              />
            ))}
          </View>

          <Text style={styles.resendText}>
            {timer > 0 ? (
              `${OTP_CONST.RESENT_CODE_IN} ${formattedTime}`
            ) : (
              <>
                {OTP_CONST.DIDNT_RECEIVE_CODE}{' '}
                <Text style={styles.resendAction} onPress={handleResend}>
                  {OTP_CONST.RESEND_CODE}
                </Text>
              </>
            )}
          </Text>

          <InlineActionText
            text={COMMON_CONST.ALREADY_HAVING_ACCOUNT}
            actionText={COMMON_CONST.LOGIN}
            onPress={goToLogin}
            textStyle={styles.spacingMedium}
          />
        </View>
        <RoundedIconButton icon="arrowForward"
          disabled={!isOtpComplete || loading} onPress={() => handleSubmit()}
          style={{
            position: 'absolute',
            right: 30,
            bottom: 80,
          }} />

        <OTPInfoSheet
          visible={showInfo}
          onClose={() => setShowInfo(false)} />
      </BlackLayout>
    </Pressable>
  );
}

// ================= STYLES =================
const styles = StyleSheet.create({
  root: { flex: 1 },

  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',

  },
  content: {
    flex: 1,
    paddingTop: 8,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  otpBox: {
    width: 45,
    height: 55,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: AppColors.textSecondary,
    textAlign: 'center',
    fontSize: 20,
    color: AppColors.textPrimary,
  },
  filledBox: {
    borderColor: AppColors.textPrimary,
  },
  resendText: {
    marginTop: 20,
    color: AppColors.textSecondary,
  },
  resendAction: {
    color: AppColors.textRed,
    fontWeight: '800',
  },

  spacingSmall: {
    marginTop: 6,
  },

  spacingMedium: {
    marginTop: 10,
  },
});