import React from "react";
import { StyleSheet, ViewStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppColors } from "@/theme";

type Props = {
  children: React.ReactNode;
  style?: ViewStyle;
};

const BlackLayout: React.FC<Props> = ({ children, style }) => {
  return (
    <SafeAreaView style={[styles.background, styles.container, style]}>
        {children}
    </SafeAreaView>
  );
};

export default BlackLayout;

const styles = StyleSheet.create({
    background: {
        flex: 1,
        // backgroundColor: '#ece5e5',
        backgroundColor: AppColors.app_bg_Color,
    },
    container: {
        flex: 1,
    },
});