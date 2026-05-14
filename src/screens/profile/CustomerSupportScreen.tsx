import React, { useState } from "react";
import { BlackLayout } from "@/layouts"
import { StyleSheet, ScrollView, View, Text, TextInput } from "react-native";
import { AppButton, CommonText, Header, Loader, 
  TitleBlock, Divider } from "@/components";
import { CONSTANTS, CONTACT_US_INFO } from "@/constants";
import { AppColors } from "@/theme";
import { useAppNavigation } from "@/hooks";
import { showSuccessFlow, validateEmptyTextInput } from "@/utils";

const {
  CUSTOMER_SUPPORT, EMAIL_TITLE, PHONE_TITLE,
  SEND_US_MESSAGE, SEND_MESSAGE, TYPE_YOUR_MESSAGE,
  MSGE_SUCCESS_DESC, MESSAGE_FIELD
} = CONSTANTS.PROFILE_SCREEN

const {
  EMPTY_STRING, SUCCESS
} = CONSTANTS.COMMON

const CustomerSupportScreen = () => {
  const [message, setMessage] = useState(EMPTY_STRING);
  const [error, setError] = useState<String>(EMPTY_STRING);
  const [loading, setLoading] = useState(false);
  const navigation = useAppNavigation();


  const validate = (): boolean => {
    const emptyMsg = validateEmptyTextInput(message, MESSAGE_FIELD);
    if (emptyMsg) {
      setError(emptyMsg);
      return false;
    }
    setError(EMPTY_STRING);
    return true;
  };

  const handleSendMessage = (): void => {
    if (!validate()) { return }
    showSuccessFlow({
      setLoading,
      title: SUCCESS,
      message: MSGE_SUCCESS_DESC,
      delayTime: 2000,
      onOk: () => {
        navigation.goBack();
      },
    });
  };

  return (
    <BlackLayout>
      <View style={styles.container}>
        <Header title={CUSTOMER_SUPPORT} />
        <Divider width="120%" thickness={0.5} color={AppColors.white_half} />

        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.infoCard}>
            <TitleBlock title={EMAIL_TITLE} subtitle={CONTACT_US_INFO.SUPPORT_EMAIL}
              titleColor={AppColors.cardTitleColor} subtitleColor={AppColors.white}
              titleFontSize={14} subTitleFontSize={16} isBoldTitleFont={false} />

            <TitleBlock title={PHONE_TITLE} subtitle={CONTACT_US_INFO.SUPPORT_PHONE}
              titleColor={AppColors.cardTitleColor} subtitleColor={AppColors.white}
              titleFontSize={14} subTitleFontSize={16} isBoldTitleFont={false} />
          </View>

          <View style={styles.form}>
            <CommonText color={AppColors.cardTitleColor} size={16}>
              {SEND_US_MESSAGE}</CommonText>
            <TextInput
              style={styles.input}
              placeholder={TYPE_YOUR_MESSAGE}
              placeholderTextColor={AppColors.text_placeholder}
              multiline
              value={message}
              onChangeText={(text) => {
                setMessage(text);
                if (error) setError(EMPTY_STRING);
              }} />
            {error && (
              <Text style={{ color: AppColors.textRed, marginTop: 5 }}> {error} </Text>
            )}

            <AppButton title={SEND_MESSAGE}
              onPress={() => {
                handleSendMessage()
              }}
              style={{ width: 200, alignSelf: 'center', marginTop: 40 }} />
          </View>
        </ScrollView>
      </View>
      <Loader visible={loading}/>
    </BlackLayout>
  );
}

export default CustomerSupportScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  infoCard: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 16,
    padding: 20,
    gap: 30,
    marginTop: 20,
  },
  form: {
    marginTop: 30,
  },
  input: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 12,
    padding: 16,
    height: 120,
    color: "#fff",
    marginTop: 10,
    textAlignVertical: "top",
  },
});