import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, Animated, TextComponent } from "react-native";
import { BlackLayout } from "@/layouts";
import { AppButton, CommonText } from "@/components"
import { useAppNavigation } from "@/hooks";
import { AppIcon } from '@/components';
import { AppColors } from "@/theme";
import { CONSTANTS } from "@/constants";

const {
  HURRAY, ORDER_PLACED, ORDER_PLACED_DESC, ORDER_NUMBER,
  BACK_TO_HOME
} = CONSTANTS.PAYMENT_SCREEN

const PaymentSuccessScreen = () => {
  const { goToMovieTab } = useAppNavigation();

  const scaleAnim = useRef(new Animated.Value(0)).current;
  const ripple1 = useRef(new Animated.Value(0)).current;
  const ripple2 = useRef(new Animated.Value(0)).current;
  const ripple3 = useRef(new Animated.Value(0)).current;


  useEffect(() => {
  const createRipple = (anim: Animated.Value) =>
    Animated.loop(
      Animated.sequence([
        Animated.timing(anim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(anim, {
          toValue: 0,
          duration: 0,
          useNativeDriver: true,
        }),
      ])
    );

  const rippleAnim1 = createRipple(ripple1);
  const rippleAnim2 = createRipple(ripple2);
  const rippleAnim3 = createRipple(ripple3);

  rippleAnim1.start();
  const timeout = setTimeout(() => rippleAnim3.start(), 800);

  Animated.spring(scaleAnim, {
    toValue: 1,
    friction: 5,
    tension: 100,
    useNativeDriver: true,
  }).start();

  return () => {
    rippleAnim1.stop();
    rippleAnim2.stop();
    rippleAnim3.stop();
    clearTimeout(timeout);
  };
}, []);

  const rippleStyle = (anim: Animated.Value) => ({
    transform: [
      {
        scale: anim.interpolate({
          inputRange: [0, 1],
          outputRange: [0.8, 2.5],
        }),
      },
    ],
    opacity: anim.interpolate({
      inputRange: [0, 1],
      outputRange: [0.5, 0],
    }),
  });

  const rippleView = () => {
    return (
    <View style={styles.iconContainer}>
      <Animated.View style={[styles.ripple, rippleStyle(ripple1)]} />
      <Animated.View style={[styles.ripple, rippleStyle(ripple2)]} />
      <Animated.View style={[styles.ripple, rippleStyle(ripple3)]} />

      <Animated.View
        style={[styles.checkCircle, { transform: [{ scale: scaleAnim }] },]}>
        <AppIcon name="round_check_success" size={40} color={AppColors.icon_grey} />
      </Animated.View>
    </View>
  )}

  return (
    <BlackLayout>
      <View style={styles.container}>
        {/* <CloseButton rounded={true}/> */}

        <CommonText color={AppColors.textPrimary} 
        size={22} style={{ marginBottom: 4, marginTop: 10 }}> {HURRAY} </CommonText>
        <CommonText color={AppColors.textSecondary} size={30} style={{ marginBottom: 10 }}>
          {ORDER_PLACED} </CommonText>

        {rippleView()}

        <CommonText color={AppColors.text_Sucess_Green} size={16}
          style={{ textAlign: 'center', marginBottom: 45 }}>
          {ORDER_PLACED_DESC} </CommonText>


        <View style={styles.orderBox}>
          <Text style={styles.orderText}>{ORDER_NUMBER}</Text>
          <Text style={styles.orderNumber}>#1243</Text>
        </View>
      </View>

      <AppButton title={BACK_TO_HOME} onPress={goToMovieTab}
        style={styles.button} />
    </BlackLayout>
  );
};

export default PaymentSuccessScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 30,
  },

  iconContainer: {
    width: 120,
    height: 120,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 50,
    marginTop: 80
  },

  ripple: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: AppColors.text_Sucess_Green,
  },

  checkCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: AppColors.text_Sucess_Green,
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
  },

  orderBox: {
    backgroundColor: AppColors.white_half,
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginBottom: 0,
    marginTop: 0,
    alignItems: "center",
  },

  orderText: {
    fontSize: 13,
    color: AppColors.textBlack,
  },

  orderNumber: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
  },

  button: {
    width: 200,
    alignSelf: 'center',
    marginBottom: 25,
  },
});