import React, { useRef, useState, useCallback } from 'react';
import {
  View, StyleSheet, FlatList, Dimensions,
  Image, NativeSyntheticEvent, NativeScrollEvent, Pressable,
} from 'react-native';

import { ONBOARDING_SLIDES } from '@/data/onboarding.data';
import { OnboardingSlide } from '@/models';
import { useAppNavigation } from '@/hooks';
import { AppButton, CommonText } from '@/components';
import { AppColors } from '@/theme';
import { CONSTANTS, BUTTON_CONFIG } from '@/constants';

const { width, height } = Dimensions.get('window');
const {
  GET_STARTED, SKIP,
} = CONSTANTS.INFO_SCREEN;


const InfoScreen = () => {
  const { goToMobileNumber } = useAppNavigation();

  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList<OnboardingSlide>>(null);

  // ================= HANDLERS =================
  const handleScrollEnd = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      const index = Math.round(
        e.nativeEvent.contentOffset.x / width
      );
      setCurrentIndex(index);
    },
    []
  );

  // ================= RENDERERS =================
  const renderSlide = useCallback(
    ({ item }: { item: OnboardingSlide }) => (
      <View style={styles.slide}>
        <Image source={item.image} style={styles.image} />

        <View style={styles.overlay} />

        <View style={styles.textContainer}>
          <CommonText size={28} style={styles.title}>
            {item.title}
          </CommonText>

          <CommonText size={16} style={styles.description}>
            {item.description}
          </CommonText>
        </View>
      </View>
    ),
    []
  );

  const renderPagination = () => (
    <View style={styles.pagination}>
      {ONBOARDING_SLIDES.map((_, index) => (
        <View
          key={index}
          style={[
            styles.dot,
            index === currentIndex && styles.activeDot,
          ]}
        />
      ))}
    </View>
  );

  const renderSkipButton = () => {
    if (currentIndex === ONBOARDING_SLIDES.length - 1) return null;

    return (
      <Pressable
        style={styles.skipButton}
        onPress={goToMobileNumber}
      >
        <CommonText size={14} style={styles.skipText}>
         {SKIP}
        </CommonText>
      </Pressable>
    );
  };

  const renderCTAButton = () => {
    if (currentIndex !== ONBOARDING_SLIDES.length - 1) return null;

    return (
      <AppButton
        title={GET_STARTED}
        size={BUTTON_CONFIG.sizes.large}
        style={styles.ctaButton}
        onPress={goToMobileNumber}
      />
    );
  };

  // ================= UI =================
  return (
    <View style={styles.container}>
      {renderSkipButton()}

      <FlatList
        ref={flatListRef}
        data={ONBOARDING_SLIDES}
        renderItem={renderSlide}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScrollEnd}
      />

      {renderPagination()}
      {renderCTAButton()}
    </View>
  );
};

export default InfoScreen;

// ================= STYLES =================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.app_bg_Color,
  },

  slide: {
    width,
    height,
    justifyContent: 'center',
    alignItems: 'center',
  },

  image: {
    width,
    height,
    position: 'absolute',
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.75)',
  },

  textContainer: {
    position: 'absolute',
    bottom: 140,
    alignItems: 'center',
    paddingHorizontal: 20,
  },

  title: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '700',
    marginBottom: 10,
  },

  description: {
    color: '#fff',
    textAlign: 'center',
  },

  pagination: {
    position: 'absolute',
    bottom: 90,
    flexDirection: 'row',
    alignSelf: 'center',
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#888',
    margin: 6,
  },

  activeDot: {
    width: 16,
    backgroundColor: '#fff',
  },

  skipButton: {
    position: 'absolute',
    top: 60,
    right: 20,
    zIndex: 10,
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 30,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },

  skipText: {
    color: '#fff',
    fontWeight: '600',
  },

  ctaButton: {
    width: 180,
    position: 'absolute',
    bottom: 30,
    alignSelf: 'center',
  },
});