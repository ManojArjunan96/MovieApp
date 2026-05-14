import React from "react";
import {
  View, Text, FlatList, Pressable, StyleSheet,
} from "react-native";
import { COUNTRIES } from "@/data";
import { AppColors } from "@/theme";

type Country = {
  id: string;
  name: string;
  code: string;
  flag: string;
};

type Props = {
  selectedCountry: Country;
  onSelect: (country: Country) => void;
  onClose: () => void;
};

const CountryPickerSheet: React.FC<Props> = ({
  selectedCountry, onSelect, onClose, }) => {
  return (
    <View style={styles.overlay}>
      <Pressable style={styles.backdrop} onPress={onClose} />

      <View style={styles.sheet}>
        <FlatList
          data={COUNTRIES}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => {
            const isSelected = item.id === selectedCountry.id;

            return (
              <Pressable
                style={[styles.item, isSelected && styles.selectedItem]}
                onPress={() => {
                  onSelect(item);
                  onClose();
                }}
              >
                <Text style={styles.text}>
                  {item.flag} {item.name} ({item.code})
                </Text>

                {/* Right side dot */}
                <View
                  style={[
                    styles.radio,
                    isSelected && styles.radioSelected,
                  ]}
                />
              </Pressable>
            );
          }}
        />
      </View>
    </View>
  );
};

export default CountryPickerSheet;

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "flex-end",
  },
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  sheet: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 12,
    maxHeight: "50%",
    paddingHorizontal: 8,
  },

  item: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between", // 👈 important
    paddingVertical: 12,
    paddingHorizontal: 8,
  },

  selectedItem: {
    backgroundColor: "rgba(0,0,0,0.07)", // subtle highlight
    borderRadius: 8,
  },

  text: {
    fontSize: 16,
  },

  radio: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: "#999",
  },

  radioSelected: {
    backgroundColor: AppColors.accent,
    borderColor: AppColors.accent,
  },

});