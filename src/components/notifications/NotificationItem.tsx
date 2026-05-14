import React from "react";
import { View, Text, StyleSheet } from "react-native";

import { AppIcon } from "@/components";
import { IconKey } from "@/constants";

interface Props {
  title: string;
  message: string;
  time: string;
  icon?: IconKey;
  isNew?: boolean;
}

const NotificationItem = ({
  title,
  message,
  time,
  icon = "home",
  isNew = false,
}: Props) => {
  return (
    <View style={[styles.container, isNew && styles.newItem]}>
      <AppIcon
        name={icon}
        size={24}
        color="#ff8a00"
      />

      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.message}>{message}</Text>
        <Text style={styles.time}>{time}</Text>
      </View>
    </View>
  );
};

export default NotificationItem;


const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    padding: 14,
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 10,
    alignItems: "center",
    elevation: 2,
  },

  newItem: {
    borderLeftWidth: 3,
    borderLeftColor: "#ff8a00",
  },

  textContainer: {
    marginLeft: 12,
    flex: 1,
  },

  title: {
    fontSize: 15,
    fontWeight: "600",
    color: "#222",
  },

  message: {
    fontSize: 13,
    color: "#666",
    marginTop: 2,
  },

  time: {
    fontSize: 11,
    color: "#999",
    marginTop: 4,
  },
});