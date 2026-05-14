
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MovieStackParamList } from './types';

import MovieScreen from '../screens/movie/MovieScreen';
import TrendingNowMovieScreen from '../screens/movie/TrendingNowMoviesScreen';

const Stack = createNativeStackNavigator<MovieStackParamList>();

const MovieStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MovieList" component={MovieScreen} />
      {/* <Stack.Screen name="TrendingNowMovieList" component={TrendingNowMovieScreen} /> */}
    </Stack.Navigator>
  );
};

export default MovieStack;

