import React from "react";
import { TouchableOpacity, Image, StyleSheet, ViewStyle } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { AppColors } from "@/theme";
import { AppIcon } from "@/components";


type BackButtonProps = {
  rounded?: boolean;
  style?: ViewStyle;
};

const BackButton = ({ rounded = false, style }: BackButtonProps) => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      onPress={() => navigation.goBack()}
      style={[
        styles.base,
        rounded && styles.rounded,
        style,
      ]}
    >
      <AppIcon name="arrowBack" color='#fff'/>
    </TouchableOpacity>
  );
};

export default BackButton;

const styles = StyleSheet.create({
  base: {
    padding: 4,
  },
  rounded: {
    width: 40,
    height: 40,
    backgroundColor: AppColors.app_bg_Color,
    borderColor: AppColors.textSecondary,
    borderWidth: 1,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    width: 28,
    height: 28,
    resizeMode: "contain",
    tintColor: "#fff",
  },
});