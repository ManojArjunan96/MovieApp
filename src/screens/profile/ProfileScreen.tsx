import React from "react";
import { View, ScrollView, StyleSheet } from "react-native";
import { BlackLayout } from "@/layouts";
import {
  Header, UserDetailsCard, BankingSettings,
  AppButton,
} from "@/components";
import { CONSTANTS } from "@/constants";
import { useAppNavigation } from "@/hooks";

const {
  LOGOUT
} = CONSTANTS.PROFILE_SCREEN
const ProfileScreen = () => {
  const { goToMobileNumber } = useAppNavigation();

  return (
    <BlackLayout>
      <View style={{ paddingHorizontal: 20 }}>
        <Header title={CONSTANTS.PROFILE_SCREEN.PROFILE} />
      </View>
        <ScrollView showsVerticalScrollIndicator={false}>
          <UserDetailsCard />
          <BankingSettings />
          <AppButton title={LOGOUT} variant='danger' 
          onPress={goToMobileNumber}
          style={styles.logoutBtn} />
        </ScrollView>
    </BlackLayout>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create ({
  logoutBtn: {
    width: 250,
    marginTop: 25,
    alignSelf: 'center'
  }
})
