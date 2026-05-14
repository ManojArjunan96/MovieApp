import React, { useState, useMemo, useRef, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  Pressable,
  TouchableOpacity,
  ActivityIndicator,
  Animated,
  TextInput,
  useWindowDimensions,
} from 'react-native';

import { BlackLayout } from '@/layouts';
import { MovieViewModel } from '@/viewModels';
import { useAppNavigation } from '@/hooks';
import { AppIcon, Header } from '@/components';
import { MovieImages } from '@/assets';
import { AppColors } from '@/theme';

type MovieCardProps = {
  item: any;
  onPress: () => void;
  cardWidth: number;
  posterHeight: number;
};

const MovieCard = ({
  item,
  onPress,
  cardWidth,
  posterHeight,
}: MovieCardProps) => {
  const [imageError, setImageError] = useState(false);

  return (
    <Pressable style={[styles.card, { width: cardWidth }]} onPress={onPress}>
      <Image
        source={
          imageError || !item?.posterURL?.original
            ? MovieImages.defaultPoster
            : { uri: item.posterURL.original }
        }
        style={[styles.poster, { height: posterHeight }]}
        resizeMode="cover"
        onError={() => setImageError(true)}
      />

      <View style={styles.overlay}>
        <Text style={styles.overlayText}>
          {item.id}. {item.movieName}
        </Text>
      </View>
    </Pressable>
  );
};

const TrendingNowMoviesScreen = () => {
  const { width } = useWindowDimensions();
  const isTablet = width >= 500;
  const CARD_WIDTH = (width - 40) / 2;

  const { goToMovieDetails } = useAppNavigation();
  const { movies, loading } = MovieViewModel();

  const openMovieDetails = (item: any) => {
    goToMovieDetails(item);
  };

  const [searchQuery, setSearchQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const searchWidth = useRef(new Animated.Value(0)).current;

  const expandSearch = () => {
    setIsFocused(true);
    Animated.timing(searchWidth, {
      toValue: 1,
      duration: 250,
      useNativeDriver: false,
    }).start();
  };

  const collapseSearch = () => {
    Animated.timing(searchWidth, {
      toValue: 0,
      duration: 250,
      useNativeDriver: false,
    }).start(() => {
      setIsFocused(false);
      setSearchQuery('');
    });
  };

  const filteredMovies = useMemo(() => {
    return movies.filter((movie: any) =>
      movie.movieName?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, movies]);

  const renderMovie = useCallback(
    ({ item }: any) => {
      const posterHeight = isTablet ? 420 : 220;

      return (
        <MovieCard
          item={item}
          onPress={() => openMovieDetails(item)}
          cardWidth={CARD_WIDTH}
          posterHeight={posterHeight}
        />
      );
    },
    [isTablet, CARD_WIDTH]
  );

  const renderHeader = () => {
    const widthInterpolate = searchWidth.interpolate({
      inputRange: [0, 1],
      outputRange: ['75%', '100%'],
    });

    return (
      <View>
        <View style={{ paddingHorizontal: 20 }}>
          <Header title="All Movies" />
        </View>

        <View style={styles.searchWrapper}>
          <Animated.View
            style={[styles.searchContainer, { width: widthInterpolate }]}
          >
            <AppIcon
              name="search_trendingNow"
              size={20}
              color={AppColors.icon_grey}
            />

            <TextInput
              placeholder="Search movies..."
              placeholderTextColor="#aaa"
              value={searchQuery}
              onChangeText={setSearchQuery}
              style={styles.searchInput}
              onFocus={expandSearch}
            />

            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <AppIcon
                  name="close_trendingNow"
                  size={20}
                  color={AppColors.icon_grey}
                />
              </TouchableOpacity>
            )}
          </Animated.View>

          {isFocused && (
            <TouchableOpacity onPress={collapseSearch}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  if (loading) {
    return (
      <BlackLayout>
        {renderHeader()}
        <View style={styles.loader}>
          <ActivityIndicator size="large" />
        </View>
      </BlackLayout>
    );
  }

  return (
    <BlackLayout>
      {renderHeader()}

      <FlatList
        data={filteredMovies}
        renderItem={renderMovie}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        initialNumToRender={8}
        maxToRenderPerBatch={8}
        windowSize={5}
        removeClippedSubviews
      />
    </BlackLayout>
  );
};

export default TrendingNowMoviesScreen;

const styles = StyleSheet.create({
  card: {
    margin: 10,
    borderRadius: 10,
    overflow: 'hidden',
  },

  poster: {
    width: '100%',
    borderRadius: 10,
  },

  overlay: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: 'rgba(0,0,0,0.8)',
    padding: 6,
  },

  overlayText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },

  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginBottom: 10,
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#343434',
    borderRadius: 10,
    paddingHorizontal: 10,
    height: 40,
    flex: 1,
  },

  searchInput: {
    flex: 1,
    color: '#fff',
    marginLeft: 8,
  },

  cancelText: {
    color: '#fff',
    marginLeft: 10,
    fontSize: 16,
  },

  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});