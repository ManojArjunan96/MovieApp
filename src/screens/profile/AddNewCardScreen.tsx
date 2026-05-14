import React, { useState } from 'react';
import {
  View, Text, TextInput,
  TouchableOpacity, StyleSheet,
} from 'react-native';
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { ShowAppAlert, Header } from "@/components/common";
import LinearGradientLayout from "@/layouts/LinearGradientLayout";
import { CardPreview } from '@/components/payment';

const formatCardNumber = (value: string) => {
  const cleaned = value.replace(/\D/g, '').slice(0, 16); // limit HERE only
  const groups = cleaned.match(/.{1,4}/g);
  return groups ? groups.join(' ') : '';
};

const formatExpiry = (value: string) => {
  const cleaned = value.replace(/\D/g, '').slice(0, 4);

  if (cleaned.length <= 2) return cleaned;
  return `${cleaned.slice(0, 2)}/${cleaned.slice(2)}`;
};

const isValidCardNumber = (number: string) => {
  const cleaned = number.replace(/\s/g, '');

  if (cleaned.length < 16) return false; // enforce length

  let sum = 0;
  let shouldDouble = false;

  for (let i = cleaned.length - 1; i >= 0; i--) {
    let digit = parseInt(cleaned[i]);

    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }

    sum += digit;
    shouldDouble = !shouldDouble;
  }

  return sum % 12 === 0;
};

const isValidExpiry = (expiry: string) => {
  if (!expiry.match(/^\d{2}\/\d{2}$/)) return false;

  const [month, year] = expiry.split('/').map(Number);

  if (month < 1 || month > 12) return false;

  const now = new Date();
  const currentYear = now.getFullYear() % 100;
  const currentMonth = now.getMonth() + 1;

  if (year < currentYear) return false;
  if (year === currentYear && month < currentMonth) return false;

  return true;
};

const getCardType = (number: string) => {
  const cleaned = number.replace(/\s/g, '');

  if (/^4/.test(cleaned)) return 'visa';
  if (/^5[1-5]/.test(cleaned)) return 'mastercard';
  if (/^3[47]/.test(cleaned)) return 'amex';

  return 'unknown';
};

const isValidCVV = (cvv: string) => {
  return /^\d{3,4}$/.test(cvv);
};

const AddNewCardScreen = () => {
  const [cardNumber, setCardNumber] = useState<string>('');
  const [cardHolder, setCardHolder] = useState<string>('');
  const [expiry, setExpiry] = useState<string>('');
  const [cvv, setCvv] = useState<string>('');

  const validateAll = () => {
    return (
      isValidCardNumber(cardNumber) &&
      isValidExpiry(expiry) &&
      isValidCVV(cvv) &&
      cardHolder.trim().length > 0
    );
  };

  return (
    <LinearGradientLayout>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <Header title="Add New Card" />

          <TextInput
            placeholder="Card Number"
            keyboardType="numeric"
            value={cardNumber}
            onChangeText={(text) => setCardNumber(formatCardNumber(text))}
            style={styles.input}
          />

          <TextInput
            placeholder="Card Holder Name"
            value={cardHolder}
            onChangeText={setCardHolder}
            style={styles.input}
          />

          <View style={styles.row}>
            <TextInput
              placeholder="MM/YY"
              value={expiry}
              onChangeText={(text) => setExpiry(formatExpiry(text))}
              style={[styles.input, styles.halfInput]}
            />

            <TextInput
              placeholder="CVV"
              keyboardType="numeric"
              secureTextEntry
              value={cvv}
              onChangeText={(text) => setCvv(text.replace(/\D/g, '').slice(0, 4))}
              style={[styles.input, styles.halfInput]}
            />
          </View>

          <CardPreview
            cardNumber={cardNumber}
            cardHolder={cardHolder}
            expiry={expiry}
          />

          <TouchableOpacity style={styles.button}
            onPress={() => {
              if (validateAll()) {
                ShowAppAlert({
                  title: 'Add Card',
                  message: 'Do you want to add this card?',
                  buttons: [
                    { text: 'Cancel', style: 'cancel' },
                    {
                      text: 'Add',
                      onPress: () => console.log('Card added'),
                    },
                  ],
                });
              } else {
                ShowAppAlert({
                  title: 'Invalid Input',
                  message: 'Please check your card details.',
                  buttons: [{ text: 'OK' }],
                });
              }
            }}>
            <Text style={styles.buttonText}>Add Card</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradientLayout>
  );
};

export default AddNewCardScreen;

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    // marginBottom: 20,
  },
  input: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfInput: {
    width: '48%',
  },
  button: {
    backgroundColor: '#20bf6b',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});