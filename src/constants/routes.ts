export const ROUTES = {
  ROOT: {
    SPLASH: "SplashScreen",
    AUTH_STACK: "AuthStack",
    APP_STACK: "AppStack",
  },

  AUTH: {
    MOBILE_NUMBER: "MobileNumber",
    OTP_SCREEN: "OTPScreen",
    LOGIN: "Login",
    SIGNUP: "Signup",
  },

  APP: {
    MAIN_TABS: "MainTabs",
    CHOOSE_INTEREST: "ChooseInterest",
    MOVIE_DETAILS: "MovieDetails",
  },
} as const;