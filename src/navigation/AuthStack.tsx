import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import {
  InfoScreen,
  MobileNumberScreen,
  OTPScreen,
  LoginScreen,
  SignupScreen,
} from "@/screens";

const Stack = createNativeStackNavigator();

const AuthStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Info" component={InfoScreen} />
      <Stack.Screen name="MobileNumber" component={MobileNumberScreen} />
      <Stack.Screen name="OTPScreen" component={OTPScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Signup" component={SignupScreen} />
    </Stack.Navigator>
  );
};

export default AuthStack;