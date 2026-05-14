import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { BackButton } from '@/components';

type Props = {
  title?: string;
  centerTitle?: boolean;
  showBack?: boolean;
  rightComponent?: React.ReactNode;
  backRounded?: boolean;
};

const Header = ({
  title,
  centerTitle = false,
  showBack = true,
  rightComponent,
  backRounded = false,
}: Props) => {
  return (
    <View style={styles.container}>
      {/* LEFT */}
      <View style={styles.left}>
        {showBack && (
          <BackButton rounded={backRounded} />
        )}
      </View>

      {/* TITLE */}
      <View style={styles.center}>
        <Text
          style={[
            styles.title,
            centerTitle && { textAlign: "center", flex: 1 },
          ]}
        >
          {title}
        </Text>
      </View>

      {/* RIGHT */}
      <View style={styles.right}>{rightComponent}</View>
    </View>
  );
};

export default Header;

const HEADER_COLOR = "#fff";
const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    height: 56,
  },
  left: {
    width: 40,
  },
  center: {
    flex: 1,
    justifyContent: "center",
  },
  right: {
    width: 40,
    alignItems: "flex-end",
  },
  title: {
    color: HEADER_COLOR,
    fontSize: 20,
    fontWeight: "600",
  },
  icon: {
    width: 24,
    height: 24,
    tintColor: HEADER_COLOR,
  },

});