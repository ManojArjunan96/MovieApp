import React from "react";
import { View, StyleSheet, ScrollView, Platform } from "react-native";
import { BlackLayout } from "@/layouts";
import {
  Header, CommonText, SettingsCard,
  SettingsItem
} from "@/components";
import { AppColors } from "@/theme";

import { version } from "../../../package.json";
import { APP_INFO, CONSTANTS } from "@/constants";

const {
  APP_INFORMATION, APPLICATION, APP_VERSION,
  BUILD_NUMBER, PLATFORM, ENVIRONMENT, API_VERSION
} = CONSTANTS.PROFILE_SCREEN

const AppVersionScreen = () => {
  return (
    <BlackLayout>
      <View style={styles.container}>
        <Header title={APP_INFORMATION}/>

        <ScrollView showsVerticalScrollIndicator={false}>
          <CommonText color={AppColors.cardTitleColor} 
          size={14} style={{ marginTop: 10 }}>
            {APPLICATION} </CommonText>
          <SettingsCard>
            <SettingsItem title={APP_VERSION} subtitle={version}
              isShowArrow={false} />
            <SettingsItem title={BUILD_NUMBER} subtitle={APP_INFO.BUILD_NUMBER}
              isShowArrow={false} />
            <SettingsItem title={PLATFORM} subtitle={Platform.OS}
              isShowArrow={false} />
            <SettingsItem title={ENVIRONMENT} subtitle={APP_INFO.ENVIRONMENT}
              isShowArrow={false} />
            <SettingsItem title={API_VERSION} subtitle={APP_INFO.API_VERSION}
              isShowArrow={false} />
          </SettingsCard>

          <CommonText size={16} style={{ marginTop: 30, alignSelf: 'center' }}> 
            {APP_INFO.COMPANY} </CommonText>
        </ScrollView>
      </View>
    </BlackLayout>
  );
};

export default AppVersionScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
});