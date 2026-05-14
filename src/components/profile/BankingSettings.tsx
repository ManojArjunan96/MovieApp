import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SettingsCard, SettingsItem } from '@/components';
import { useAppNavigation } from '@/hooks';
import { CONSTANTS, ICON_KEYS, ICONS } from '@/constants';

const {
  LINKED_ACCOUNTS, MY_INTERESTS, MANAGE_CARDS, PAYMENT_UPI,
  PAYMENT_HISTORY, CONTACT_US, APP_INFORMATION
} = CONSTANTS.PROFILE_SCREEN

const SettingsSection = () => {
  const { goToLinkedAccounts, goToMyInterests, goToManageCards,
    goToPayment, goToPaymentHistory, goToContactUs, goToAppVersion
  } = useAppNavigation();

  return (
    <View style={styles.container}>

      {/* Account */}
      <Text style={styles.sectionTitle}>Account</Text>
      <SettingsCard>
        <SettingsItem
          icon={ICON_KEYS.LINKED_ACCOUNTS}
          title={LINKED_ACCOUNTS}
          subtitle="1 account"
          onPress={goToLinkedAccounts}
        />
      </SettingsCard>

      {/* My Interests */}
      <Text style={styles.sectionTitle}>Account</Text>
      <SettingsCard>
        <SettingsItem
          icon={ICON_KEYS.MY_INTERESTS}
          title={MY_INTERESTS}
          onPress={goToMyInterests}
        />
      </SettingsCard>

      {/* Billing */}
      <Text style={styles.sectionTitle}>Billing</Text>
      <SettingsCard>
        <SettingsItem
          icon={ICON_KEYS.MANAGE_CARDS}
          title={MANAGE_CARDS}
          onPress={goToManageCards}
        />

        <SettingsItem
          icon={ICON_KEYS.PAYMENT_UPI}
          title={PAYMENT_UPI}
          onPress={goToPayment}
        />

        <SettingsItem
          icon={ICON_KEYS.PAYMENT_HISTORY}
          title={PAYMENT_HISTORY}
          // subtitle="Past payments and invoices"
          onPress={goToPaymentHistory}
        />
      </SettingsCard>

      {/* Support */}
      <Text style={styles.sectionTitle}>Support</Text>
      <SettingsCard>
        <SettingsItem
          icon={ICON_KEYS.CONTACT_US}
          title={CONTACT_US}
          onPress={goToContactUs}
        />

        {/* <SettingsItem
          icon={ICON_KEYS.PRIVACY_POLICY}
          title={PRIVACY_POLICY}
          onPress={goToPrivacyPolicy}
        />

        <SettingsItem
          icon={ICON_KEYS.TERMS_CONDITIONS}
          title={TERMS_AND_CONDITIONS}
          onPress={goToTermsConditions}
        /> */}

        <SettingsItem
          icon={ICON_KEYS.APP_INFO}
          title={APP_INFORMATION}
          onPress={goToAppVersion}
        />
      </SettingsCard>

    </View>
  );
};

export default SettingsSection;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginTop: 0,
  },

  sectionTitle: {
    fontSize: 14,
    color: "#ddd",
    marginBottom: -5,
    marginTop: 20,
  },
});