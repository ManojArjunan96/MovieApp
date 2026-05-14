import React from "react";
import { View, StyleSheet } from "react-native";
import { BlackLayout } from "@/layouts";
import { Header, SettingsCard, SettingsItem, Divider } from "@/components";
import { CONSTANTS, ICON_KEYS } from "@/constants";
import { useAppNavigation } from '@/hooks';
import { AppColors } from "@/theme";

const {
  CONTACT_US, CUSTOMER_SUPPORT
} = CONSTANTS.PROFILE_SCREEN

const {
  PRIVACY_POLICY, TERMS_AND_CONDITIONS
} = CONSTANTS.PROFILE_SCREEN

const ContactUsScreen = () => {
  const { goToCustomerSupport, goToPrivacyPolicy, goToTermsConditions } = useAppNavigation();

  return (
    <BlackLayout>
      <View style={styles.container}>

        <Header title={CONTACT_US} />
        <Divider width="120%" thickness={0.5} color={AppColors.white_half} />

        <SettingsCard>
          <SettingsItem
            icon={ICON_KEYS.CONTACT_US}
            title={CUSTOMER_SUPPORT}
            onPress={goToCustomerSupport}
          />
        </SettingsCard>

        <SettingsCard>
          <SettingsItem
            icon={ICON_KEYS.PRIVACY_POLICY}
            title={PRIVACY_POLICY}
            onPress={goToPrivacyPolicy}
          />
        </SettingsCard>
        
        <SettingsCard>
          <SettingsItem
            icon={ICON_KEYS.TERMS_CONDITIONS}
            title={TERMS_AND_CONDITIONS}
            onPress={goToTermsConditions}
          />
        </SettingsCard>


      </View>
    </BlackLayout>
  );
};

export default ContactUsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
});