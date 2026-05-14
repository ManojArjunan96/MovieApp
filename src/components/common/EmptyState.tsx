import React, { useEffect, useRef } from "react";
import type { ComponentProps } from "react";
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Easing,
  Pressable,
} from "react-native";
import { AppIcon } from "@/components";
import { ICON_KEYS } from "@/constants";

type AppIconName = ComponentProps<typeof AppIcon>["name"];

type Props = {
  title: string;
  subtitle?: string;
  icon?: AppIconName;
  size?: number;
  titleSize?: number;
  subTitleSize?: number;
  isAnimate?: boolean;

  // ✅ New props
  isPressable?: boolean;
  onPress?: () => void;
};

const EmptyState = ({
  title,
  subtitle,
  icon = ICON_KEYS.DEFAULT_EMPTY_ICON,
  size = 80,
  titleSize = 20,
  subTitleSize = 14,
  isAnimate = false,

  isPressable = false, // ✅ default hidden
  onPress,
}: Props) => {
  const translateY = useRef(new Animated.Value(0)).current;
  const rotate = useRef(new Animated.Value(0)).current;
  const animationRef = useRef<Animated.CompositeAnimation | null>(null);

  useEffect(() => {
    if (isAnimate) {
      animationRef.current = Animated.loop(
        Animated.sequence([
          Animated.parallel([
            Animated.timing(translateY, {
              toValue: -15,
              duration: 600,
              easing: Easing.out(Easing.ease),
              useNativeDriver: true,
            }),
            Animated.timing(rotate, {
              toValue: 1,
              duration: 600,
              easing: Easing.out(Easing.ease),
              useNativeDriver: true,
            }),
          ]),
          Animated.parallel([
            Animated.timing(translateY, {
              toValue: 0,
              duration: 600,
              easing: Easing.in(Easing.ease),
              useNativeDriver: true,
            }),
            Animated.timing(rotate, {
              toValue: 0,
              duration: 600,
              easing: Easing.in(Easing.ease),
              useNativeDriver: true,
            }),
          ]),
        ])
      );

      animationRef.current.start();
    } else {
      animationRef.current?.stop();
      translateY.setValue(0);
      rotate.setValue(0);
    }

    return () => {
      animationRef.current?.stop();
    };
  }, [isAnimate]);

  const rotateInterpolate = rotate.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "20deg"],
  });

  const IconContent = (
    <Animated.View
      style={{
        transform: [{ translateY }, { rotate: rotateInterpolate }],
        marginBottom: 10,
      }}
    >
      <AppIcon name={icon} size={size} color="#aaa" />
    </Animated.View>
  );

  return (
    <View style={styles.container}>
      {/* ✅ Conditional pressable */}
      {isPressable ? (
        <Pressable onPress={onPress} hitSlop={20}>
          {IconContent}
        </Pressable>
      ) : (
        IconContent
      )}

      <Text style={[styles.title, { fontSize: titleSize }]}>
        {title}
      </Text>

      {subtitle && (
        <Text style={[styles.subtitle, { fontSize: subTitleSize }]}>
          {subtitle}
        </Text>
      )}
    </View>
  );
};

export default EmptyState;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  title: {
    fontWeight: "700",
    color: "#fff",
    textAlign: "center",
  },
  subtitle: {
    color: "#aaa",
    marginTop: 6,
    textAlign: "center",
  },
});