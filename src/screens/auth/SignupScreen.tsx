import React, { useState, useMemo } from "react";
import {
  View, StyleSheet,
  Alert, ScrollView,
} from "react-native";

import { useAppNavigation } from '@/hooks';
import { CONSTANTS } from "@/constants";
import { BlackLayout } from "@/layouts";
import {
  AppButton, BackButton,
  Loader, AppInputField, TitleBlock
} from "@/components";
import { useSignupForm } from "@/hooks";

// ================= CONSTANTS =================
const {
  SUCCESS,
  SUCCESS_MSGE_SIGN_UP,
  OK,
} = CONSTANTS.COMMON;

const {
  CREATE_ACCOUNT,
  CREATE_ACCOUNT_DESC,
  EMAIL_ADDRESS,
  PASSWORD,
  CONFIRM_PASSWORD,
  SIGN_UP,
} = CONSTANTS.SIGN_UP_SCREEN;

// ================= COMPONENT =================
const SignupScreen = () => {
  const { goBack } = useAppNavigation();
  const [loading, setLoading] = useState(false);
  const { form, errors, updateField, validate, isValid } = useSignupForm();

  // ================= REAL-TIME VALID =================
  const isFormValid = useMemo(() => {
    return (
      form.email &&
      /\S+@\S+\.\S+/.test(form.email) &&
      form.password.length >= 6 &&
      form.password === form.confirmPassword
    );
  }, [form]);

  const handleSignup = () => {
    if (!validate()) return;

    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      Alert.alert(
        SUCCESS,
        SUCCESS_MSGE_SIGN_UP,
        [{ text: OK, onPress: goBack }],
        { cancelable: false }
      );
    }, 2000);
  };

  // ================= UI =================
  return (
    <BlackLayout>
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <BackButton rounded />

        <View style={styles.header}>
          <TitleBlock
            title={CREATE_ACCOUNT}
            subtitle={CREATE_ACCOUNT_DESC}
            align="center"
            titleFontSize={28}
            subTitleFontSize={15}
          />
        </View>

        <View style={styles.form}>
          <AppInputField
            label={EMAIL_ADDRESS}
            value={form.email}
            onChangeText={(val) => updateField("email", val)}
            error={errors.email}
          />

          <AppInputField
            label={PASSWORD}
            secureTextEntry
            value={form.password}
            onChangeText={(val) => updateField("password", val)}
            error={errors.password}
          />

          <AppInputField
            label={CONFIRM_PASSWORD}
            secureTextEntry
            value={form.confirmPassword}
            onChangeText={(val) => updateField("confirmPassword", val)}
            error={errors.confirmPassword}
          />
        </View>

        <View style={styles.footer}>
          <AppButton
            title={SIGN_UP}
            onPress={handleSignup}
            disabled={!isFormValid}
          />
        </View>
      </ScrollView>

      <Loader visible={loading} />
    </BlackLayout>
  );
};

export default SignupScreen;

// ================= STYLES =================
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingHorizontal: 24,
  },

  header: {
    marginTop: 60,
    alignItems: "center",
  },

  form: {
    flex: 1,
    justifyContent: "center",
  },

  footer: {
    marginBottom: 50,
  },
});