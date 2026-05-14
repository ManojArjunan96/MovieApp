import React from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { getFocusedRouteNameFromRoute } from "@react-navigation/native";

const HIDE_TAB_ROUTES = ["MovieDetails", "TrendingNowMovieList"];

export default function CustomTabBar({ state, navigation }: BottomTabBarProps) {
  const route = state.routes[state.index];
  const routeName = getFocusedRouteNameFromRoute(route);

  if (
    route.name === "Profile" ||
    HIDE_TAB_ROUTES.includes(routeName ?? "")
  ) {
    return null;
  }

  return (
    <View style={styles.container}>
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;

        let icon = "movie";
        if (route.name === "Notification") icon = "notifications";
        if (route.name === "Profile") icon = "person";
        if (route.name === "Favorite") icon = "favorite";

        return (
          <TouchableOpacity
            key={route.key}
            onPress={() => navigation.navigate(route.name as never)}
            style={[styles.tab, isFocused && styles.activeTab]}
          >
            <MaterialIcons
              name={icon}
              size={22}
              color={isFocused ? "#fff" : "#9aa0a6"}
            />

            {isFocused && (
              <Text style={styles.label}>{route.name}</Text>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",

    left: 0,
    right: 0,
    bottom: 0,
    height: 90,
    backgroundColor: "#154d56",

    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,

    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",

    paddingBottom: 15,
  },

  tab: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 25,
  },

  activeTab: {
    backgroundColor: "#FF8C00",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    shadowColor: "#FF8C00",
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },

  label: {
    color: "#fff",
    marginLeft: 6,
    fontWeight: "600",
  },
});