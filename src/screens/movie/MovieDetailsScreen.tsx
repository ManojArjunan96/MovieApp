import React, { useRef, useContext } from "react";
import {
  View, Text, StyleSheet, TouchableOpacity,
  Animated, Dimensions,
} from "react-native";
import { useAppNavigation } from "@/hooks";
import { useRoute, useNavigation } from "@react-navigation/native";
import { WatchlistContext, FavoritesContext } from "@/context";
import { MovieDetailsTabScreen } from "@/screens";
import { MovieImages } from "@/assets";
import { AppIcon } from "@/components";
import LinearGradient from "react-native-linear-gradient";
import { AppColors } from "@/theme";

const MovieDetailsScreen = () => {
  
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { movie } = route.params;
  const { goToPlayMovieScreen } = useAppNavigation();

  const { addToWatchlist, watchlist, removeFromWatchlist } =
    useContext(WatchlistContext);
  const alreadyAdded = watchlist.some((m: any) => m.id === movie.id);
  const { favorites, addToFavorites, removeFromFavorites } =
    useContext(FavoritesContext);
  const isFavorite = favorites.some((m: any) => m.id === movie.id);

  const scrollY = useRef(new Animated.Value(0)).current;
  const posterHeight = scrollY.interpolate({
    inputRange: [-150, 0, 250],
    outputRange: isTablet
      ? [650, 500, 180]
      : [500, 350, 120],
    extrapolate: "clamp",
  });
  const posterScale = scrollY.interpolate({
    inputRange: [-150, 0],
    outputRange: [1.4, 1],
    extrapolate: "clamp",
  });

  const renderHeader = () => (
    <View style={styles.topControls}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}>
        <AppIcon name='md_arrowback' size={26} color={AppColors.icon_white} />
      </TouchableOpacity>
    </View>
  );

  const renderPoster = () => (
    <Animated.View style={[styles.posterContainer, { height: posterHeight }]}>
      <Animated.Image
        source={
          movie.posterURL?.medium
            ? { uri: movie.posterURL.medium }
            : MovieImages.defaultPoster
        }
        style={[styles.poster, { transform: [{ scale: posterScale }] }]}
        resizeMode="cover"
      />

      <TouchableOpacity
        style={styles.playButton}
        onPress={goToPlayMovieScreen}
      >
        <AppIcon
          name='md_play_arrow'
          size={36}
          color={AppColors.icon_white}
        />
      </TouchableOpacity>

      <LinearGradient
        colors={[
          "transparent",
          "rgba(0,0,0,0.4)",
          "rgba(0,0,0,0.8)",
          "#000",
        ]}
        style={styles.gradient}
      />

      {renderHeader()}
    </Animated.View>
  );

  const movieDetails = () => (
    <View style={{ marginBottom: 10 }}>
      <View style={styles.title_content}>
        <Text style={styles.title}>{movie.movieName}</Text>
        <View style={styles.favourite_watchlist_content}>
          <TouchableOpacity
            style={styles.watchlistBtn}
            onPress={() =>
              alreadyAdded ? removeFromWatchlist(movie) : addToWatchlist(movie)}>
            <AppIcon name={alreadyAdded ? "md_bookmark" : "md_bookmark_border"}
              size={40} color={AppColors.icon_white} />
          </TouchableOpacity>

          <TouchableOpacity onPress={() =>
            isFavorite ? removeFromFavorites(movie) : addToFavorites(movie)}>
            <AppIcon name={isFavorite ? "md_favorite" : "md_favorite_border"}
              size={40} color={AppColors.icon_white} />
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.movieDetails}>
        {movie.movieType} | {movie.language}
      </Text>

      <View style={styles.imdbContainer}>
        <Text style={styles.imdb}> IMDB - {movie.rating?.average ?? "0"}/10
        </Text>
        <View style={styles.likesContainer}>
          <View style={styles.likeTextContainer}>
            <AppIcon name="md_thumb_up" size={16} color={AppColors.icon_white_grey} />
            <Text style={styles.likesText}>16,129</Text>
          </View>
          <View style={styles.likeTextContainer}>
            <AppIcon name="md_favorite" size={16} color={AppColors.icon_white_grey} />
            <Text style={styles.likesText}>967</Text>
          </View>
        </View>
      </View>

      <View style={styles.genreContainer}>
        {movie.genres?.slice(0, 3).map((genre: string) => (
          <View key={genre} style={styles.genreTag}>
            <Text style={styles.genreText}>{genre}</Text>
          </View>
        ))}
      </View>
    </View>
  );

  const actionButtons = () => (
    <View style={styles.actionRow}>
      <TouchableOpacity style={styles.watchNowBtn}
        onPress={
          () => navigation.navigate
        }>
        <AppIcon name='md_play_arrow' size={20} color={AppColors.icon_grey_blue} />
        <Text style={styles.watchNowText}>Watch Now</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.trailerBtn}>
        <Text style={styles.trailerText}>Trailer</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>

      {renderPoster()}

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
      >

        <View style={styles.content}>
          {movieDetails()}
          {actionButtons()}
          <MovieDetailsTabScreen movie={movie} />
        </View>

      </Animated.ScrollView>

    </View>
  );
};

export default MovieDetailsScreen;


const SCREEN_HEIGHT = Dimensions.get("window").height;
const SCREEN_WIDTH = Dimensions.get("window").width;
const isTablet = SCREEN_WIDTH >= 768;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },

  posterContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    overflow: "hidden",
  },

  poster: {
    width: "100%",
    // height: "100%",
    height: undefined,
    aspectRatio: 2 / 3,
  },

  gradient: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    height: 80,
  },

  topControls: {
    position: "absolute",
    top: 50,
    left: 20,
    right: 20,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(50,50,58, 0.8)",
    justifyContent: "center",
    alignItems: "center",
  },

  watchlistBtn: {
    width: 40,
    height: 40,
  },

  scrollContent: {
    paddingTop: isTablet ? 500 : 350,
    paddingBottom: 40,
  },

  playButton: {
    position: "absolute",
    top: "45%",
    alignSelf: "center",
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#fff",
  },

  content: {
    paddingHorizontal: 20,
  },

  title_content: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    marginBottom: 10,
  },

  favourite_watchlist_content: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 15
  },


  title: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
  },

  movieDetails: {
    color: "#ccc",
    fontSize: 15,
  },

  imdb: {
    backgroundColor: "#F5C518",
    color: "#000",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 5,
    alignSelf: "flex-start",
    marginTop: 5,
  },

  imdbContainer: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    marginTop: 5,
    gap: 16,
  },

  likesContainer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    marginTop: 4,
    gap: 10,
  },

  likeTextContainer: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    gap: 2,
  },

  likesText: {
    color: "#ccc",
    fontSize: 12,
  },

  genreContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 30,
  },

  genreTag: {
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.5)",
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 14,
    marginRight: 10,
  },

  genreText: {
    color: "#fff",
  },

  actionRow: {
    flexDirection: "row",
    marginTop: 20,
  },

  watchNowBtn: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    backgroundColor: "#c8b6ff",
    paddingVertical: 12,
    borderRadius: 30,
    marginRight: 12,
  },

  watchNowText: {
    color: "#2d2f3a",
    fontSize: 18,
    marginLeft: 6,
  },

  trailerBtn: {
    paddingVertical: 16,
    paddingHorizontal: 14,
  },

  trailerText: {
    color: "#c8b6ff",
  },
});