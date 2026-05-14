import React from "react";
import { TouchableOpacity, StyleSheet, ViewStyle } from "react-native";
import { useAppNavigation } from '@/hooks';
import { AppColors } from "@/theme";
import { AppIcon } from "@/components";
import { ICON_KEYS } from "@/constants";

type CloseButtonProps = {
  rounded?: boolean;
  style?: ViewStyle;
};

const CloseButton = ({ rounded = false, style }: CloseButtonProps) => {
  const navigation = useAppNavigation();

  return (
    <TouchableOpacity
      onPress={() => navigation.goBack()}
      style={[
        styles.positionRight,
        rounded ? styles.rounded : styles.plain,
        style,
      ]}
    >
      <AppIcon name={ICON_KEYS.CLOSE} size={22} color={AppColors.white_half} />
    </TouchableOpacity>
  );
};

export default CloseButton;

const styles = StyleSheet.create({
  positionRight: {
    position: "absolute",
    top: 0,
    right: 20,
    zIndex: 10,
  },

  plain: {
    padding: 4,
  },

  rounded: {
    width: 40,
    height: 40,
    backgroundColor: AppColors.app_bg_Color,
    borderColor: AppColors.white_half,
    borderWidth: 1,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
});