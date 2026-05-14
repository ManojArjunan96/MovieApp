// components/InterestPill.tsx
import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

type Props = {
  label: string;
  selected: boolean;
  onPress?: () => void;
};

const InterestPill = ({ label, selected, onPress }: Props) => {
  return (
    <TouchableOpacity
      style={[
        styles.pill,
        selected && styles.selectedPill
      ]}
      onPress={onPress}
      disabled={!onPress}
      activeOpacity={onPress ? 0.7 : 1}
    >
      <Text
        style={[
          styles.text,
          selected && styles.selectedText
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
};

export default InterestPill;

const styles = StyleSheet.create({
  pill: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ccc",
    alignItems: "center",
  },
  selectedPill: {
    backgroundColor: "#ff8a00",
    borderColor: "#ff8a00",
  },
  text: {
    color: "#a39d9d",
  },
  selectedText: {
    color: "#fff",
    fontWeight: "600",
  },
});