import React, { useContext } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  Pressable,
  Dimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BlackLayout } from "@/layouts";
import { useAppNavigation } from "@/hooks";
import { FavoritesContext } from "@/context";
import { MovieImages } from "@/assets";
import { EmptyState } from "@/components";
import { CONSTANTS, ICON_KEYS } from "@/constants";

const {
  FAVORITES,
  EMPTY_FAVORITE_TITLE,
  EMPTY_FAVORITE_SUB_TITLE,
} = CONSTANTS.FAVORITE_SCREEN;

const SCREEN_WIDTH = Dimensions.get("window").width;
const CARD_WIDTH = (SCREEN_WIDTH - 40) / 2;

const MovieCard = ({ item, onPress }: any) => {
  return (
    <Pressable style={styles.card} onPress={() => onPress(item)}>
      <Image
        source={
          item?.posterURL?.original
            ? { uri: item.posterURL.original }
            : MovieImages.defaultPoster
        }
        style={styles.poster}
        resizeMode="cover"
      />
      <View style={styles.overlay}>
        <Text style={styles.overlayText}>{item.movieName}</Text>
      </View>
    </Pressable>
  );
};

const FavoriteMovieScreen = () => {
  const { goToMovieDetails, goToAllMovieList } = useAppNavigation();
  const { favorites } = useContext(FavoritesContext);
  const insets = useSafeAreaInsets();

  const openMovieDetails = (item: any) => {
    goToMovieDetails(item);
  };

  const renderMovie = ({ item }: any) => (
    <MovieCard item={item} onPress={openMovieDetails} />
  );

  if (!favorites || favorites.length === 0) {
    return (
      <BlackLayout>
        <EmptyState
          title={EMPTY_FAVORITE_TITLE}
          subtitle={EMPTY_FAVORITE_SUB_TITLE}
          icon={ICON_KEYS.EMPTY_FAVORITE_ADD}
          size={40}
          titleSize={14}
          subTitleSize={11}
          isAnimate={true}
          isPressable={true}
          onPress={goToAllMovieList}
        />
      </BlackLayout>
    );
  }

  return (
    <BlackLayout>
      <Text style={styles.title}>{FAVORITES}</Text>
      <FlatList
        data={favorites}
        renderItem={renderMovie}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 100 + insets.bottom,
        }}
      />
    </BlackLayout>
  );
};

export default FavoriteMovieScreen;

const styles = StyleSheet.create({
  title: {
    fontSize: 22,
    fontWeight: "bold",
    margin: 16,
    color: "#fff",
  },
  card: {
    width: CARD_WIDTH,
    margin: 10,
    borderRadius: 10,
    overflow: "hidden",
  },
  poster: {
    width: "100%",
    aspectRatio: 2 / 3,
    borderRadius: 10,
  },
  overlay: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    backgroundColor: "rgba(0,0,0,0.8)",
    padding: 6,
  },
  overlayText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
  },
});
