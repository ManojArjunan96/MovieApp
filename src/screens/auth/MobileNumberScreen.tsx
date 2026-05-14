import React, { useState } from 'react';
import {
  View, StyleSheet, Keyboard, Pressable
} from 'react-native';
import {
  PhoneInput, BottomSection, TitleBlock,
  CountryPickerSheet, InlineActionText,
} from '@/components';
import { BlackLayout } from '@/layouts';
import { CONSTANTS } from '@/constants';
import { validatePhone } from '@/utils';
import { useAppNavigation } from '@/hooks';
import { Loader} from '@/components';

type Country = {
  id: string;
  name: string;
  code: string;
  flag: string;
};

 // ================== CONSTANTS ==================
  const {
    TITLE, SUBTITLE, ALREADY_HAVING_ACCOUNT, LOGIN,
    GET_CODE_BUTTON, FOOTER_TEXT,
    PHONE_NUMBER_REQUIRED, MINIMUM_SIX_DIGIT, MAXIMUM_TEN_DIGIT,
  } = CONSTANTS.MOBILE_NUMBER_SCREEN;  

  const DEFAULT_COUNTRY: Country = {
    id: 'IN',
    name: 'India',
    code: '+91',
    flag: '🇮🇳',
  };

export default function MobileNumberScreen() {
  
  // ================== STATE ==================
  const [country, setCountry] = useState(DEFAULT_COUNTRY);
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [showSheet, setShowSheet] = useState(false);
  const [loading, setLoading] = useState(false);
  

  // ================== HANDLERS ==================
  const handlePhoneChange = (text: string) => {
    setPhone(text);
    if (error) setError(null);
  };

  const handleSubmit = () => {
    const validationError = validatePhone(phone, {
      required: PHONE_NUMBER_REQUIRED,
      min: MINIMUM_SIX_DIGIT,
      max: MAXIMUM_TEN_DIGIT,
    });

    if (validationError) {
      setError(validationError);
      return;
    }
    setError(null);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setPhone('');
      goToOTPScreen();
    }, 2000);
  };

  const { goToLogin, goToOTPScreen } = useAppNavigation();

  const handleSelectCountry = (selected: Country) => {
    setCountry(selected);
    setShowSheet(false);
  };

  // ================== UI ==================
  return (
    <Pressable style={{ flex: 1 }} onPress={Keyboard.dismiss}>
      <BlackLayout>
        <View style={styles.container}>
          <View style={styles.titleSection}>
            <TitleBlock title={TITLE} subtitle={SUBTITLE} />
          </View>

          <PhoneInput
            country={country}
            value={phone}
            onChange={handlePhoneChange}
            error={error || undefined}
            onPressCountry={() => setShowSheet(true)}
          />

          <InlineActionText
            text={ALREADY_HAVING_ACCOUNT}
            actionText={LOGIN}
            onPress={goToLogin}
            textStyle={{ marginTop: 6 }}
          />
        </View>

        <View style={styles.bottomSection}>
          <BottomSection
            buttonTitle={GET_CODE_BUTTON}
            footerText={FOOTER_TEXT}
            onPress={handleSubmit}
          />
        </View>

        {showSheet && (
          <CountryPickerSheet
            selectedCountry={country}
            onSelect={handleSelectCountry}
            onClose={() => setShowSheet(false)}
          />
        )}
        <Loader visible={loading} />
      </BlackLayout>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
  },
  titleSection: {
    marginTop: 24,
  },
  bottomSection: {
    paddingHorizontal: 44
  }
});