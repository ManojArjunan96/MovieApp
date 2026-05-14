import React, { useState, useEffect } from "react";
import { View, ScrollView, StyleSheet } from "react-native";
import { BlackLayout } from "@/layouts";
import { Header, SectionTitle, Loader, Divider } from "@/components";
import { TERMS_SECTIONS } from '@/data';
import { CONSTANTS } from "@/constants";
import { AppColors } from "@/theme";


const TermsConditionsScreen = () => {
  const [loading, setLoading] = useState(false);
  
    useEffect(() => {
      setLoading(true);
      const timer = setTimeout(() => {
        setLoading(false);
      }, 2000);
      return () => clearTimeout(timer);
    }, []);

  return (
    <BlackLayout>
      <View style={styles.container}>
        <Header title={CONSTANTS.PROFILE_SCREEN.TERMS_AND_CONDITIONS} />
        <Divider width="120%" thickness={0.5} color={AppColors.white_half} />

        {loading ? (
          <Loader visible={true} backgroundColor={AppColors.overlayTransparent} />
        ) : (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}>
            {TERMS_SECTIONS.map((section) => (
              <SectionTitle key={section.title} title={section.title}>
                {section.content}
              </SectionTitle>
            ))}
          </ScrollView>
        )}
      </View>
    </BlackLayout>
  );
};

export default TermsConditionsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  scrollContent: {
    paddingBottom: 40,
  },
});