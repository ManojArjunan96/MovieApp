import { Movie } from '../models/movie.model';
import { NavigatorScreenParams } from '@react-navigation/native';

// ---------- AUTH STACK ----------
export type AuthStackParamList = {
  MobileNumber: undefined;
  OTPScreen: undefined;
  Login: undefined;
  Signup: undefined;
};

// ---------- MOVIE STACK ----------
export type MovieStackParamList = {
  MovieList: undefined;
  // TrendingNowMovieList: undefined;
};

// ---------- BOTTOM TABS ----------
export type BottomTabParamList = {
  Home: undefined;
  Movies: NavigatorScreenParams<MovieStackParamList>; 
  Favorite: undefined;
  Notification: undefined;
  Profile: undefined;
};

// ---------- APP STACK ----------
export type AppStackParamList = {
  MainTabs: NavigatorScreenParams<BottomTabParamList>; 

  TrendingNowMovieList: undefined;
  VideoPlayerScreen: undefined;


  ChooseInterest: undefined;
  MovieDetails: { movie: Movie };

  MyInterests: undefined;
  TermsConditions: undefined;
  ContactUs: undefined;
  CustomerSupport: undefined;
  AppVersion: undefined;
  PrivacyPolicy: undefined;

  ManageCards: undefined;
  Payment: undefined;
  PaymentSuccess: undefined;
  AddNewCard: undefined;
  PaymentHistory: undefined;

  LinkedAccounts: undefined;
};

// ---------- ROOT STACK ----------
export type RootStackParamList = {
  SplashScreen: undefined;

  AuthStack: NavigatorScreenParams<AuthStackParamList>;
  AppStack: NavigatorScreenParams<AppStackParamList>;

  Info: undefined;
};