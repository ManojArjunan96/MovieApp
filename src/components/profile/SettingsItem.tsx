import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import type { ComponentProps } from "react";
import { AppIcon } from "@/components";

type AppIconName = ComponentProps<typeof AppIcon>["name"];

interface Props {
  title: string;
  subtitle?: string;
  icon?: AppIconName; // optional now
  isShowArrow?: boolean;
  onPress?: () => void;
}

const SettingsItem = ({
  title,
  subtitle,
  icon,
  isShowArrow = true,
  onPress,
}: Props) => {

  const Container = isShowArrow && onPress ? TouchableOpacity : View;

  return (
    <Container
      style={styles.container}
      {...(Container === TouchableOpacity ? { onPress } : {})}
    >
      <View style={styles.leftSection}>

        {/* Icon */}
        {icon && (
          <AppIcon name={icon} size={24} color="#444" />
        )}

        {/* Text */}
        <View style={[styles.textContainer, !icon && { marginLeft: 0 }]}>
          <Text style={styles.title}>{title}</Text>
          {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        </View>

      </View>

      {isShowArrow && (
        <AppIcon name="keyBoard_right_arrow" size={22} color="#777" />
      )}
    </Container>
  );
};

export default SettingsItem;

const styles = StyleSheet.create({
  container: {
    minHeight: 60,
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 0.5,
    borderColor: "#b4afaf",
  },

  leftSection: {
    flexDirection: "row",
    alignItems: "center",
  },

  textContainer: {
    marginLeft: 12,
  },

  title: {
    fontSize: 16,
    fontWeight: "500",
    color: "#222",
  },

  subtitle: {
    fontSize: 13,
    color: "#777",
    marginTop: 2,
  },
});