import React from "react";
import {
  View,
  StyleSheet,
  ViewStyle,
  DimensionValue,
} from "react-native";

type Props = {
  width?: DimensionValue;
  thickness?: number;
  color?: string;
  style?: ViewStyle;
};

const Divider = ({
  width = "60%",
  thickness = 1,
  color = "#333",
  style,
}: Props) => {
  return (
    <View
      style={[
        styles.divider, {
          width,
          height: thickness,
          backgroundColor: color,
        },
        style,
      ]}
    />
  );
};

export default Divider;

const styles = StyleSheet.create({
  divider: {
    alignSelf: "center",
    marginVertical: 12,
  },
});