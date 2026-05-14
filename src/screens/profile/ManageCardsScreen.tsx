import React from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import { BlackLayout } from "@/layouts";
import { AppButton, Header, CardItem, TitleBlock } from "@/components";
import { useAppNavigation } from "@/hooks";
import { CONSTANTS } from "@/constants";

const {
  MANAGE_CARDS, ADD_NEW, SAVED_CARDS, SAVED_CARDS_DESC,
} = CONSTANTS.PROFILE_SCREEN

const ManageCardsScreen = () => {
  const { goToAddNewCard } = useAppNavigation();

  return (
    <BlackLayout>
      <View style={styles.container}>
        <View style={styles.headerContainer}>
          <View style={{ flex: 1 }}>
            <Header title={MANAGE_CARDS} />
          </View>
          <AppButton
            title={ADD_NEW}
            variant='primary'
            size='small'
            style={{ width: 100, height: 35, backgroundColor: "#0f6fa8" }}
            onPress={ goToAddNewCard }
          />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>

          <View style={styles.section}>
            <TitleBlock title={SAVED_CARDS}
              subtitle={SAVED_CARDS_DESC}
              titleFontSize={16} subTitleFontSize={12} marginBottom={20} />

            <CardItem brand="VISA" number="xxxx 1234" expiry="02/25" primary />
            <CardItem brand="MASTERCARD" number="xxxx 5678" expiry="12/25" />
          </View>
        </ScrollView>
      </View>
    </BlackLayout>
  );
};

export default ManageCardsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  section: {
    marginTop: 20,
  },

});