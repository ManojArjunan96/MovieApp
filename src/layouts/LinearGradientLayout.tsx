// import React from 'react';
// import { StyleSheet, ViewStyle } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import LinearGradient from 'react-native-linear-gradient';

// type Props = {
//   children: React.ReactNode;
//   style?: ViewStyle;
// };

// const LinearGradientLayout: React.FC<Props> = ({ children, style }) => {
//   return (
//     <LinearGradient
//       colors={['rgba(173,216,230,0.6)', 'rgba(255,255,255,0.1)']}
//       start={{ x: 0, y: 0 }}
//       end={{ x: 0, y: 1 }}
//       style={{ flex: 1 }}
//     >
//       <SafeAreaView style={[styles.container, style]}>
//         {children}
//       </SafeAreaView>
//     </LinearGradient>
//   );
// };

// export default LinearGradientLayout;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
// });


import React from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import LinearGradient from "react-native-linear-gradient";

import { InfoImages } from "@/assets"; // adjust if needed

type Props = {
  children: React.ReactNode;
  style?: ViewStyle;
};

const LinearGradientLayout: React.FC<Props> = ({ children, style }) => {
  return (
    <View style={styles.root}>
      
      {/* Background Image */}
      {/* <Image
        source={InfoImages.info2}
        style={styles.backgroundImage}
        resizeMode="cover"
      /> */}

      {/* Gradient Overlay */}
      <LinearGradient
        colors={["rgba(173,216,230,0.6)", "rgba(255,255,255,0.1)"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.gradient}
      >
        <SafeAreaView style={[styles.container, style]}>
          {children}
        </SafeAreaView>
      </LinearGradient>

    </View>
  );
};

export default LinearGradientLayout;

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },

  backgroundImage: {
    ...StyleSheet.absoluteFillObject,
    width: "100%",
    height: "100%",
    opacity: 0.25, // subtle background
  },

  gradient: {
    flex: 1,
  },

  container: {
    flex: 1,
  },
});