import React, { useState } from 'react';
import {
  StyleSheet, Text, Image, View, FlatList, ScrollView, ActivityIndicator,
  TouchableOpacity, Pressable,
} from 'react-native'

import { useAppNavigation } from '@/hooks';
import { BlackLayout } from '@/layouts';
import { MovieViewModel } from '@/viewModels';
import { Movie } from '@/models';
import { useContext } from "react";
import { WatchlistContext, FavoritesContext } from "@/context";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { EmptyState, AppIcon } from '@/components';
import { InfoImages, MovieImages } from '@/assets';
import { ICON_KEYS, CONSTANTS } from '@/constants';
import { ProfileContext } from '@/context';
import { ProfileIcons } from "@/assets";
import { AppColors } from '@/theme';

type MovieCardProps = {
  item: Movie;
};

const {
  WELCOME_TEXT, WELCOME_TEXT_DESC, CATEGORIES, TRENDING_NOW, SEE_ALL,
  WATCHLIST, FAVOURITES, WATCHLIST_EMPTY_TITLE, WATCHLIST_EMPTY_DESC, 
  FAVORITE_EMPTY_TITLE, FAVORITE_EMPTY_DESC,

} = CONSTANTS.MOVIE_SCREEN

const MovieScreen = () => {
  const insets = useSafeAreaInsets();
  const { profileImage } = useContext(ProfileContext);
  const { movies: movies, loading } = MovieViewModel();
  const { watchlist } = useContext(WatchlistContext);
  const { favorites } = useContext(FavoritesContext);

  const { goToMovieDetails, goToAllMovieList, goToProfile } = useAppNavigation();

  const openTrendingNow_See_All = () => {
    goToAllMovieList();
  };

  const categories = ["Action", "Comedy", "Romance", "Drama", "Horror"];

  const renderHeader = () => (
    <View style={styles.header}>
      <View style={styles.headerTitle}>
        <Text style={styles.subTitle}>{WELCOME_TEXT}</Text>
        <Text style={styles.title}>{WELCOME_TEXT_DESC}</Text>
      </View>

      <TouchableOpacity onPress={goToProfile}>
        {/* <Image
          source={InfoImages.info1}
          style={styles.headerMenuIcon}>
        </Image> */}
        <Image source={profileImage || ProfileIcons.userDefault} style={styles.headerMenuIcon}/>
      </TouchableOpacity>
    </View>
  );


  const renderCategories = () => {
    return (
      <View style={styles.categoryContainer}>

        {/* Title Row */}
        <View style={styles.categoryHeader}>
          <Text style={styles.categoryTitle}>{CATEGORIES}</Text>
          {/* <Text style={styles.viewAll}>View all</Text> */}
        </View>

        {/* Category Pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          {categories.map((item, index) => (
            <TouchableOpacity key={index} style={styles.categoryChip}>
              <Text style={styles.categoryText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

      </View>
    );
  };

  const MovieCard = ({ item }: MovieCardProps) => {
    const [imageError, setImageError] = useState(false);
    const [loading, setLoading] = useState(true);
    const openMovieDetails = (item: Movie) => {
      goToMovieDetails(item);
    };

    return (
      <Pressable
        style={styles.card}
        onPress={() => openMovieDetails(item)}
      >
        <Image
          source={
            imageError || !item?.posterURL?.original
              ? MovieImages.defaultPoster
              : { uri: item.posterURL.original }
          }
          style={styles.poster}
          resizeMode={imageError ? "cover" : "contain"}
          onLoadEnd={() => setLoading(false)}
          onError={() => {
            setImageError(true);
            setLoading(false);
          }}
        />

        <View style={styles.ratingOverlay}>
          <Text style={styles.ratingText}>
            {(item.movieName ?? "").toUpperCase()}
          </Text>
        </View>
      </Pressable>
    );
  };
  if (loading) {
    return (
      <BlackLayout>
        {renderHeader()}
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" />
        </View>
      </BlackLayout>
    );
  }

  return (
    <BlackLayout>
      {renderHeader()}
      <FlatList
        data={movies}
        keyExtractor={(item) => item.id.toString()}
        renderItem={() => null}
        contentContainerStyle={{
          paddingBottom: 110 + insets.bottom,
        }}
        ListHeaderComponent={
          <View>
            {renderCategories()}

            {/* Trending Now */}
            <View style={styles.content}>
              <View style={styles.cardSection}>
                <Text style={styles.cardSectionTitle}>{TRENDING_NOW}</Text>
                <TouchableOpacity onPress={openTrendingNow_See_All}>
                  <View style={styles.seeAllSection}>
                    <Text style={styles.cardSectionSeeAll}>{SEE_ALL}</Text>
                    <AppIcon name='rightArrow' size={22} color='#FFA500'/>
                  </View>
                </TouchableOpacity>
              </View>

              <FlatList
                style={{ height: 240 }}
                data={movies.slice(0, 10)}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => <MovieCard item={item} />}
                horizontal
                showsHorizontalScrollIndicator={false}
              />
            </View>

            {/* Watchlist */}
            <View style={[styles.content, { marginTop: 10 }]}>
              <View style={styles.cardSection}>
                <Text style={styles.cardSectionTitle}>{WATCHLIST}</Text>
              </View>

              {watchlist.length === 0 ? (
                <EmptyState
                  title={WATCHLIST_EMPTY_TITLE}
                  subtitle={WATCHLIST_EMPTY_DESC}
                  icon={ICON_KEYS.EMPTY_BOOK_MARKS} size={40} titleSize={14} subTitleSize={11}
                />
              ) : (
                <FlatList
                  style={{ height: 240 }}
                  data={watchlist}
                  keyExtractor={(item, index) => `${item.id}-${index}`}
                  renderItem={({ item }) => <MovieCard item={item} />}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                />
              )}
            </View>

            {/* Favourites */}
            <View style={[styles.content, { marginTop: 10 }]}>
              <View style={styles.cardSection}>
                <Text style={styles.cardSectionTitle}>{FAVOURITES}</Text>
              </View>

              {favorites.length === 0 ? (
                <EmptyState
                  title={FAVORITE_EMPTY_TITLE}
                  subtitle={FAVORITE_EMPTY_DESC}
                  icon="empty_favorite" size={40} titleSize={14} subTitleSize={11}
                />
              ) : (
                <FlatList
                  style={{ height: 240 }}
                  data={favorites}
                  keyExtractor={(item, index) => `${item.id}-${index}`}
                  renderItem={({ item }) => <MovieCard item={item} />}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                />
              )}
            </View>
          </View>
        }
      />
    </BlackLayout>
  );

};

export default MovieScreen;


const styles = StyleSheet.create({
  header: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
  },
  headerTitle: {
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    paddingLeft: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  subTitle: {
    fontSize: 14,
    fontWeight: 'condensed',
    color: '#fff',
    textAlign: 'center',
  },
  headerMenuIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    resizeMode: 'cover',
    borderColor: AppColors.profilePic_Border_Color,
    borderWidth: 0.8,
  },
  content: {
    marginVertical: 10,
  },
  cardSection: {
    height: 60,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  seeAllSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 8,
  },
  cardSectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginHorizontal: 16,
    marginBottom: 10,
  },
  cardSectionSeeAll: {
    fontSize: 14,
    color: "#FFA500",
    marginRight: 4,
  },
  card: {
    marginHorizontal: 10,
    marginRight: 12,
    borderWidth: 2.5,
    borderColor: 'rgba(15, 0, 0, 0.2)',
    borderRadius: 10,
    overflow: 'hidden',
  },
  poster: {
    width: 160,
    height: 220,
    borderRadius: 10,
  },
  ratingOverlay: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: 40,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  ratingText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },



  /* ********  Categories *******  */
  categoryContainer: {
    marginTop: 20,
    paddingHorizontal: 16,
  },

  categoryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },

  categoryTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
  },

  viewAll: {
    color: "#FFA500",
    fontSize: 14,
  },

  categoryChip: {
    backgroundColor: "#2d2f3a",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 25,
    marginRight: 10,
  },

  categoryText: {
    color: "#fff",
    fontSize: 14,
  }

});