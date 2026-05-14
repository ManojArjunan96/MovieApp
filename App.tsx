import React from "react";
import { NavigationContainer, Theme } from "@react-navigation/native";
import { enableScreens } from "react-native-screens";

import { AppProviders } from "@/context";
import RootStack from "@/navigation/RootStack";
import { CommonToast } from "@/components";

enableScreens();

export default function App() {
  return (
    <>
    <AppProviders>
      <NavigationContainer theme={MyTheme}>
        <RootStack />
      </NavigationContainer>
    </AppProviders>
    <CommonToast/>
    </>
  );
}

const MyTheme: Theme = {
  dark: true,     
  colors: {
    primary: "#fff",
    background: "#0C1D20",
    card: "#0C1D20",

    text: "#fff",
    border: "#000",
    notification: "red",
  },
  fonts: {
    regular: {
      fontFamily: "System",
      fontWeight: "400",
    },
    medium: {
      fontFamily: "System",
      fontWeight: "500",
    },
    bold: {
      fontFamily: "System",
      fontWeight: "700",
    },
    heavy: {
      fontFamily: "System",
      fontWeight: "800",
    },
  },
};