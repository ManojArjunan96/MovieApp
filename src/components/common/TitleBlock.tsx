import React from "react";
import { View, Text, StyleSheet, TextStyle } from "react-native";

type Props = {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  titleFontSize?: number;
  subTitleFontSize?: number;
  isBoldTitleFont?: boolean;
  titleFontWeight?: TextStyle["fontWeight"];
  marginBottom?: number;
  titleColor?: string;
  subtitleColor?: string;
};

const TitleBlock = ({
  title,
  subtitle,
  align = "left",
  titleFontSize = 24,
  subTitleFontSize = 14,
  isBoldTitleFont = true,
  titleFontWeight = "700",
  marginBottom = 0,
  titleColor = "#fff",
  subtitleColor = "#aaa",
}: Props) => {
  const isCenter = align === "center";

  return (
    <View style={[{ marginBottom }, isCenter && styles.center]}>
      <Text
        style={[
          styles.title,
          {
            fontSize: titleFontSize,
            color: titleColor,
          },
          isBoldTitleFont && { fontWeight: titleFontWeight },
          isCenter && styles.textCenter,
        ]}
      >
        {title}
      </Text>

      {subtitle && (
        <Text
          style={[
            styles.subtitle,
            {
              fontSize: subTitleFontSize,
              color: subtitleColor,
            },
            isCenter && styles.textCenter,
          ]}
        >
          {subtitle}
        </Text>
      )}
    </View>
  );
};

export default TitleBlock;

const styles = StyleSheet.create({
  center: {
    alignItems: "center",
  },
  textCenter: {
    textAlign: "center",
  },
  title: {
    // fontWeight: "700",
  },
  subtitle: {
    marginTop: 6,
  },
});