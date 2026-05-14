import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { BlackLayout } from '@/layouts';
import { Header, handleLinkAccount, handleUnlinkAccount, 
  AccountCard } from '@/components';
import { linkedAccountsData } from '@/models';
import { CONSTANTS } from '@/constants';

const { LINKED_ACCOUNTS } = CONSTANTS.PROFILE_SCREEN;

const LinkedAccountsScreen = () => {
  return (
    <BlackLayout>
      <View style={styles.container}>
        <Header title={LINKED_ACCOUNTS} />

        <ScrollView>
          {linkedAccountsData.map((account) => (
            <AccountCard
              key={account.id}
              account={account}
              onLink={handleLinkAccount}
              onUnlink={handleUnlinkAccount}
            />
          ))}
        </ScrollView>
      </View>
    </BlackLayout>
  );
};

export default LinkedAccountsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
});