import React from "react";
import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native";
import { ProfileIcons } from "@/assets";
import { useAppNavigation } from "@/hooks";

const ProfileHeader = () => {
  const { goToMovieTab } = useAppNavigation();

  return (
    <View style={styles.header}>
      <TouchableOpacity onPress={goToMovieTab}>
        <Image source={ProfileIcons.arrowBack} style={styles.icon} />
      </TouchableOpacity>

      <Text style={styles.title}>Profile</Text>
    </View>
  );
};

export default ProfileHeader;

const styles = StyleSheet.create({
  header: {
    height: 60,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    marginLeft: 12,
  },

  icon: {
    width: 30,
    height: 30,
    resizeMode: "contain",
    tintColor: "#fff",
  },
});