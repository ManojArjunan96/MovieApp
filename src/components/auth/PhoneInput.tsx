import React from 'react';
import {
  View, Text,
  TextInput, StyleSheet, Pressable,
} from 'react-native';
import { AppColors } from '@/theme';
import { AppIcon } from '@/components';
import { CONSTANTS } from '@/constants';

type Country = {
  id: string;
  name: string;
  code: string;
  flag: string;
};

type Props = {
  country: Country;
  value: string;
  onChange: (text: string) => void;
  onPressCountry: () => void;
  error?: string;
};

const PhoneInput: React.FC<Props> = ({
  country,
  value,
  onChange,
  onPressCountry,
  error,
}) => {

  const handleChange = (text: string) => {
    const cleaned = text.replace(/[^0-9]/g, '').slice(0, 10);
    onChange(cleaned);
  };

  return (
    <View>
      <View style={styles.container}>
        <Pressable
          style={styles.countryContainer}
          onPress={onPressCountry}
        >
          <Text style={styles.flag}>{country.flag}</Text>
          <Text style={styles.code}>{country.code}</Text>
          <AppIcon name="arrowDown" size={16} color='#fff' />
        </Pressable>

        <View style={styles.divider} />

        <TextInput
          value={value}
          onChangeText={handleChange}
          placeholder={CONSTANTS.MOBILE_NUMBER_SCREEN.ENTER_MOBILE_NUMBER}
          placeholderTextColor={AppColors.textSecondary}
          style={styles.input}
          keyboardType="number-pad"
          maxLength={10}
        />
      </View>

      {/* Error */}
      {error ? <Text style={styles.error_PhoneField}>{error}</Text> : null}
    </View>
  );
};

export default PhoneInput;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: AppColors.card,
    borderRadius: 25,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginTop: 20,
  },
  countryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  flag: {
    fontSize: 16,
  },
  code: {
    color: AppColors.textPrimary,
  },
  divider: {
    width: 1,
    height: 20,
    backgroundColor: AppColors.textSecondary,
    marginHorizontal: 10,
    opacity: 0.4,
  },
  input: {
    flex: 1,
    color: AppColors.textPrimary,
    height: 35,
  },
  error_PhoneField: {
    color: 'red',
    paddingTop: 4
  }
});