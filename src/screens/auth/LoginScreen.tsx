import React, { useState } from 'react';
import {
  View, Alert, StyleSheet, TouchableWithoutFeedback, Keyboard,
} from 'react-native';
import {
  Loader, InlineActionText, AppInputField,
  AppButton, TitleBlock,
  BackButton,
} from '@/components';
import { CONSTANTS } from '@/constants';
import { useAppNavigation, useLoginForm } from '@/hooks';
import { BlackLayout } from '@/layouts';

// ================= CONSTANTS =================
const {
  SUCCESS, SUCCESS_MSGE_SIGN_IN, OK, PLACEHOLDER_EMAIL, PLACEHOLDER_PASSWORD,
} = CONSTANTS.COMMON;

const {
  SIGN_IN_APP, SIGN_IN_SUBTITLE,
  EMAIL_ADDRESS, PASSWORD, SIGN_IN, DONT_HAVE_AN_ACCOUNT, SIGN_UP
} = CONSTANTS.LOGIN_SCREEN;

// ================= COMPONENT ==================
const LoginScreen = () => {
  const { goToChooseInterestScreen, goToSignUpScreen } = useAppNavigation();
  const [ loading, setLoading ] = useState(false);
  const { form, errors, updateField, validate, isValid } = useLoginForm();

  const handleLogin = () => {
    if (!validate()) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);

      Alert.alert(
        SUCCESS,
        SUCCESS_MSGE_SIGN_IN,
        [{ text: OK, onPress: goToChooseInterestScreen }],
        { cancelable: false }
      );
    }, 2000);
  };

  return (
    <BlackLayout>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <View style={styles.container}>
          <BackButton rounded={true} style={{marginTop:12}}/>
          {Header()}
          <Form form={form} errors={errors} onChange={updateField}/>
          <Footer onLogin={handleLogin} onSignup={goToSignUpScreen} disabled={!isValid}/>
        </View>
      </TouchableWithoutFeedback>
      <Loader visible={loading} />
    </BlackLayout>
  );
};

export default LoginScreen;

// ================= SUB COMPONENTS =================

const Header = () => (
  <View style={styles.header}>
    <TitleBlock
      title={SIGN_IN_APP}
      subtitle={SIGN_IN_SUBTITLE}
      align='center'
      titleFontSize={28}
      subTitleFontSize={15}
    />
  </View>
);

// ============== FORM ===============
type FormProps = {
  form: {
    email: string;
    password: string;
  };
  errors: {
    email: string;
    password: string;
  };
  onChange: (key: 'email' | 'password', value: string) => void;
};

const Form = ({ form, errors, onChange }: FormProps) => (
  <View style={styles.form}>
    <AppInputField
      label={EMAIL_ADDRESS}
      autoCapitalize='none'
      keyboardType='email-address'
      placeholder={PLACEHOLDER_EMAIL}
      value={form.email}
      onChangeText={(val) => onChange('email', val)}
      error={errors.email}
    />

    <AppInputField
      label={PASSWORD}
      secureTextEntry
      textContentType='password'
      autoComplete='password'
      placeholder={PLACEHOLDER_PASSWORD}
      value={form.password}
      onChangeText={(val) => onChange('password', val)}
      error={errors.password}
    />
  </View>
);

// ============= FOOTER ==============
type FooterProps = {
  onLogin: () => void;
  onSignup: () => void;
  disabled: boolean;
};

const Footer = ({ onLogin, onSignup, disabled }: FooterProps) => (
  <View style={styles.footer}>
    <AppButton
      title={SIGN_IN}
      onPress={onLogin}
      disabled={disabled}
    />

    <InlineActionText
      text={DONT_HAVE_AN_ACCOUNT}
      actionText={SIGN_UP}
      onPress={onSignup}
      textStyle={styles.signupText}
    />
  </View>
);


// ================= STYLES =================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
  },
  header: {
    marginTop: 60,
    alignItems: 'center',
  },
  form: {
    flex: 1,
    justifyContent: 'center',
  },
  footer: {
    marginBottom: 50,
  },
  signupText: {
    marginTop: 10,
    alignSelf: 'center',
  },
});