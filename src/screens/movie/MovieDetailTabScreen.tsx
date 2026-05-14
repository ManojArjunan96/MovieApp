import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet, Image, FlatList,
} from "react-native";
import { fetchMovieCast } from '@/services';
import { Cast } from '@/models';
import {CastDetailsModel} from '@/components/Movie/Sheet';
import { MovieImages } from "@/assets";


const tabs = ["Overview", "Seasons", "Comments"];

const MovieDetailsTabScreen = ({ movie }: any) => {

  const [activeTab, setActiveTab] = useState(0);
  const [tabWidth, setTabWidth] = useState(0);
  const [cast, setCast] = useState<Cast[]>([]);
  const translateX = useRef(new Animated.Value(0)).current;

  const [selectedCast, setSelectedCast] = useState<Cast | null>(null);
  const [visible, setVisible] = useState(false);

  const openCast = (person: Cast) => {
    setSelectedCast(person);
    setVisible(true);
  };

  const closeCast = () => {
    setVisible(false);
  };

  useEffect(() => {
    console.log("Movie ID received:", movie?.id);
    const loadCast = async () => {
      if (!movie?.id) return;

      try {
        const castData = await fetchMovieCast(movie.id);
        setCast(castData);
      } catch (error) {
        console.warn("Failed to load cast:", error);
        setCast([]);
      }
    };

    loadCast();
  }, [movie?.id]);

  const handlePress = (index: number) => {
    setActiveTab(index);

    Animated.spring(translateX, {
      toValue: index * tabWidth,
      useNativeDriver: true,
    }).start();
  };

  const handleCastPress = (cast: Cast) => {
    console.log("Pressed cast:", cast.name);
    openCast(cast)
  };

  return (
    <View
      style={styles.container}
      onLayout={(e) => {
        const width = e.nativeEvent.layout.width;
        setTabWidth(width / tabs.length);
      }}
    >

      <View style={styles.tabRow}>
        {tabs.map((tab, index) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tabButton, { width: tabWidth }]}
            onPress={() => handlePress(index)}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === index && styles.activeText
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}

        {tabWidth > 0 && (
          <Animated.View
            style={[
              styles.indicator,
              {
                width: tabWidth,
                transform: [{ translateX }]
              }
            ]}
          />
        )}

        <View style={styles.fullWidthBorder} />
      </View>

      <View style={styles.content}>

        {activeTab === 0 && (
          <View>

            <Text style={styles.summary}>
              {movie.summary || "No description available."}
            </Text>

            <Text style={styles.castTitle}> Cast </Text>
            {cast.length === 0 ? (
              <Text style={{ color: "#777", marginTop: 10 }}>
                Cast information not available
              </Text>
            ) : (
              <FlatList
                  data={cast}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  keyExtractor={(item, index) => `${item.id}-${index}`}
                  initialNumToRender={6}
                  maxToRenderPerBatch={6}
                  windowSize={5}
                  renderItem={({ item }: { item: Cast }) => (
                  <TouchableOpacity
                    style={styles.castItem}
                    onPress={() => handleCastPress(item)}
                    activeOpacity={0.7}
                  >
                    <Image
                      source={
                        item.image?.medium ? { uri: item.image.medium }
                          : MovieImages.defaultPoster
                      }
                      style={styles.castImage}
                      resizeMode="cover"
                    />
                    <Text style={styles.castName}>{item.name}</Text>
                  </TouchableOpacity>
                )}
              />
            )}
          </View>
        )}

        {activeTab === 1 && (
          <Text style={styles.placeholder}>
            Seasons coming soon
          </Text>
        )}

        {activeTab === 2 && (
          <Text style={styles.placeholder}>
            Comments coming soon
          </Text>
        )}

      </View>

      {/* Cast Modal */}
      <CastDetailsModel
        visible={visible}
        person={selectedCast}
        onClose={closeCast}
      />
      
    </View>
  );
};

export default MovieDetailsTabScreen;

const styles = StyleSheet.create({

  container: {
    marginTop: 20,
  },

  tabRow: {
    flexDirection: "row",
    position: "relative",
  },

  fullWidthBorder: {
    position: "absolute",
    bottom: 0,
    left: -20,
    right: -20,
    height: 1,
    backgroundColor: "#333",
  },

  tabButton: {
    alignItems: "center",
    paddingVertical: 15,
  },

  tabText: {
    color: "#777",
    fontSize: 16,
  },

  activeText: {
    color: "#fff",
    fontWeight: "600",
  },

  indicator: {
    position: "absolute",
    bottom: 0,
    height: 3,
    backgroundColor: "#9b5cff",
  },

  content: {
    marginTop: 15,
  },

  castTitle: {
    color: "#fff",
    fontWeight: 'bold',
    fontSize: 20,
    marginTop: 20,
  },


  summary: {
    color: "#ccc",
    fontSize: 16,
    lineHeight: 22,
    marginTop: 20,
  },

  placeholder: {
    color: "#888",
  },

  castItem: {
    marginTop: 20,
    marginRight: 10,
    alignItems: "center",
    width: 100,
  },

  castImage: {
    width: 100,
    height: 130,
    borderRadius: 15,
    backgroundColor: "#222",
    borderColor: '#fff',
    borderWidth: 1,
  },

  castName: {
    color: "#fff",
    fontSize: 12,
    marginTop: 5,
    textAlign: "center",
  },
});