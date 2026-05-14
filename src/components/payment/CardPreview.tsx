import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = {
  cardNumber: string;
  cardHolder: string;
  expiry: string;
};

const CardPreview: React.FC<Props> = ({
  cardNumber,
  cardHolder,
  expiry,
}) => {
  return (
    <View style={styles.cardPreview}>
      <Text style={styles.cardNumber}>
        {cardNumber || 'XXXX XXXX XXXX XXXX'}
      </Text>

      <View style={styles.cardRow}>
        <Text style={styles.cardLabel}>Card Holder</Text>
        <Text style={styles.cardLabel}>Expiry</Text>
      </View>

      <View style={styles.cardRow}>
        <Text style={styles.cardValue}>
          {cardHolder || 'YOUR NAME'}
        </Text>
        <Text style={styles.cardValue}>
          {expiry || 'MM/YY'}
        </Text>
      </View>
    </View>
  );
};

export default CardPreview;

const styles = StyleSheet.create({
  cardPreview: {
    backgroundColor: '#4b7bec',
    borderRadius: 12,
    padding: 20,
    marginTop: 25,
    marginBottom: 100,
    height: 200,
  },
  cardNumber: {
    color: '#fff',
    fontSize: 20,
    letterSpacing: 2,
    marginBottom: 20,
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cardLabel: {
    color: '#dcdde1',
    fontSize: 12,
  },
  cardValue: {
    color: '#fff',
    fontSize: 16,
    marginTop: 4,
  },
});