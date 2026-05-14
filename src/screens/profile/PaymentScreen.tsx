import React from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import { BlackLayout } from "@/layouts";
import { AppButton, PaymentProvider, TitleBlock, Header } from "@/components";
import { useAppNavigation } from "@/hooks";
import { CONSTANTS } from "@/constants";

const {
    PAYMENT_METHODS, PAYMENT_METHODS_DESC
} = CONSTANTS.PROFILE_SCREEN

const PaymentScreen = () => {
  const { goToPaymentSuccess } = useAppNavigation();

    return (
        <BlackLayout>
            <View style={styles.container}>
                <Header title='Payment' />
                <View style={styles.section}>
                    <TitleBlock title={PAYMENT_METHODS}
                        subtitle={PAYMENT_METHODS_DESC}
                        titleFontSize={16} subTitleFontSize={12} marginBottom={20} />
                    <PaymentProvider name="PayPal" />
                    <PaymentProvider name="Apple Pay" />
                </View>
            </View>
            <AppButton
                title="Finish to payment"
                style={styles.payButton}
            onPress={goToPaymentSuccess}
            />
        </BlackLayout>
    );
};

export default PaymentScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 20,
    },

    section: {
        marginTop: 20,
        paddingHorizontal: 14
    },

    payButton: {
        marginBottom: 20,
        width: 250,
        alignSelf: 'center'
    },

});