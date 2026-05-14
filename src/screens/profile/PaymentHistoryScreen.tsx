import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { BlackLayout } from '@/layouts';
import { Header, PaymentHistoryCard } from '@/components';
import { CONSTANTS } from '@/constants';
import { PaymentHistoryData } from '@/data';
import { PaymentHistory } from '@/models';

const PaymentHistoryScreen = () => {
  const renderItem = ({ item }: { item: PaymentHistory }) => (
    <PaymentHistoryCard
      title={item.title}
      date={item.date}
      amount={item.amount}
      status={item.status}
    />
  );

  return (
    <BlackLayout>
      <View style={styles.container}>
        <Header title={CONSTANTS.PROFILE_SCREEN.PAYMENT_HISTORY} />

        <FlatList
          data={PaymentHistoryData}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingTop: 10 }}
        />
      </View>
    </BlackLayout>
  );
};

export default PaymentHistoryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
});