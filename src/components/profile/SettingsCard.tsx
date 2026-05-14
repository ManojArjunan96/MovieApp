import React from "react";
import { View, StyleSheet } from "react-native";

const SettingsCard = ({ children }: any) => {
  return <View style={styles.card}>{children}</View>;
};

export default SettingsCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#dadada",
    borderRadius: 18,
    marginTop: 15,
    overflow: "hidden",

    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
});