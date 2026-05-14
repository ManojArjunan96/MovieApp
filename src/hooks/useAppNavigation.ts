import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import {
  RootStackParamList,
  AuthStackParamList,
  AppStackParamList,
} from '@/navigation/types';

import { ROUTES } from '@/constants';

// Root navigation type
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const useAppNavigation = () => {
  const navigation = useNavigation<NavigationProp>();

  // ================= GENERIC HELPERS (🔥 BEST PRACTICE) =================
  const goToAuth = <T extends keyof AuthStackParamList>(
    screen: T,
    params?: AuthStackParamList[T]
  ) => {
    navigation.navigate(ROUTES.ROOT.AUTH_STACK, {
      screen,
      params,
    } as any);
  };

  const goToApp = <T extends keyof AppStackParamList>(
    screen: T,
    params?: AppStackParamList[T]
  ) => {
    navigation.navigate(ROUTES.ROOT.APP_STACK, {
      screen,
      params,
    } as any);
  };

  return {
    ...navigation,

    // ================= COMMON =================
    goBack: () => navigation.goBack(),

    // ================= AUTH FLOW =================
    goToMobileNumber: () => goToAuth('MobileNumber'),
    goToOTPScreen: () => goToAuth('OTPScreen'),
    goToLogin: () => goToAuth('Login'),
    goToSignUpScreen: () => goToAuth('Signup'),

    // ================= APP FLOW =================
    goToChooseInterestScreen: () => goToApp('ChooseInterest'),
    goToMovieTab: () => goToApp('MainTabs'),

    goToMovieDetails: (movie: AppStackParamList['MovieDetails']['movie']) => goToApp('MovieDetails', { movie }),

    goToProfile: () =>
      navigation.navigate(ROUTES.ROOT.APP_STACK, {
        screen: 'MainTabs',
        params: {
          screen: 'Profile',
        },
      } as any),

    goToAllMovieList: () => goToApp('TrendingNowMovieList'),
    goToPlayMovieScreen: () => goToApp('VideoPlayerScreen'),
    
    ///Profile
    goToLinkedAccounts: () => goToApp('LinkedAccounts'),
    goToMyInterests: () => goToApp('MyInterests'),
    goToManageCards: () => goToApp('ManageCards'),
    goToPayment: () => goToApp('Payment'),
    goToPaymentHistory: () => goToApp('PaymentHistory'),
    goToContactUs: () => goToApp('ContactUs'),
    goToCustomerSupport: () => goToApp('CustomerSupport'),
    goToPrivacyPolicy: () => goToApp('PrivacyPolicy'),
    goToTermsConditions: () => goToApp('TermsConditions'),
    goToAppVersion: () => goToApp('AppVersion'),



    goToAddNewCard: () => goToApp('AddNewCard'),
    goToPaymentSuccess: () => goToApp('PaymentSuccess'),

    // ================= GENERIC =================
    goToAuth,
    goToApp,
  };
};