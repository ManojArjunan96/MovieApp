import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import {
  ProfileScreen,
  NotificationsScreen,
  FavoriteMovieScreen,
} from "@/screens";

import MovieStack from "./MovieStack";
import CustomTabBar from "./CustomTabBar";

const Tab = createBottomTabNavigator();

const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <Tab.Screen name="Movies" component={MovieStack} />
      <Tab.Screen name="Favorite" component={FavoriteMovieScreen} />
      <Tab.Screen name="Notification" component={NotificationsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export default MainTabs;