import React, { useEffect, useRef } from "react";
import { View, StyleSheet, Animated, Text } from "react-native";
import { BlackLayout } from "@/layouts";

const SplashScreen = ({ navigation }: any) => {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 900,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 900,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setTimeout(() => {
        navigation.replace("AuthStack", {
          screen: "Info",
        });
      }, 3000);
    });
  }, []);

  return (
    <BlackLayout>
      <View style={styles.container}>
        <Animated.View
          style={{
            opacity,
            transform: [{ translateY }],
          }}
        >
          <Text style={styles.title}>Hollywood</Text>
          <Text style={styles.tagline}>Unlimited Movies. Anytime.</Text>
        </Animated.View>
      </View>
    </BlackLayout>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 42,
    fontWeight: "800",
    color: "#E50914", // cinematic red
    letterSpacing: 2,
  },
  tagline: {
    marginTop: 10,
    fontSize: 14,
    color: "#aaa",
    letterSpacing: 1,
    alignSelf: 'center',
  },
});