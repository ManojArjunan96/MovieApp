import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import MainTabs from "./MainTabs";
import {
  TrendingNowMoviesScreen,
  MovieDetailsScreen,
  MyInterestScreen,
  TermsConditionsScreen,
  ContactUsScreen,
  AppVersionScreen,
  PrivacyPolicyScreen,
  ManageCardsScreen,
  PaymentScreen,
  PaymentSuccessScreen,
  LinkedAccountsScreen,
  PaymentHistoryScreen,
  AddNewCardScreen,
  ChooseInterestScreen,
  CustomerSupportScreen,
  VideoPlayerScreen
} from "@/screens";

const Stack = createNativeStackNavigator();

const AppStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen name="TrendingNowMovieList" component={TrendingNowMoviesScreen} />
      <Stack.Screen name="MovieDetails" component={MovieDetailsScreen} />
      <Stack.Screen name="VideoPlayerScreen" component={VideoPlayerScreen} />
      <Stack.Screen name="ChooseInterest" component={ChooseInterestScreen} />

      <Stack.Screen name="MyInterests" component={MyInterestScreen} />
      <Stack.Screen name="LinkedAccounts" component={LinkedAccountsScreen} />
      <Stack.Screen name="PaymentHistory" component={PaymentHistoryScreen} />
      <Stack.Screen name="TermsConditions" component={TermsConditionsScreen} />
      <Stack.Screen name="ContactUs" component={ContactUsScreen} />
      <Stack.Screen name="CustomerSupport" component={CustomerSupportScreen} />
      <Stack.Screen name="AppVersion" component={AppVersionScreen} />
      <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicyScreen} />

      <Stack.Screen name="Payment" component={PaymentScreen} />
      <Stack.Screen name="ManageCards" component={ManageCardsScreen} />
      <Stack.Screen name="PaymentSuccess" component={PaymentSuccessScreen} />
      <Stack.Screen name="AddNewCard" component={AddNewCardScreen} />
    </Stack.Navigator>
  );
};

export default AppStack;