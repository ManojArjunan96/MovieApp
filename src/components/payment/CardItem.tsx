import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface Props {
  brand: string;
  number: string;
  expiry: string;
  primary?: boolean;
}

const CardItem = ({ brand, number, expiry, primary }: Props) => {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.brand}>{brand}</Text>

        <Text style={styles.number}>
          {brand} {number}
        </Text>

        <Text style={styles.expiry}>
          Expires {expiry}
        </Text>
      </View>

      {primary && (
        <View style={styles.primaryBadge}>
          <Text style={styles.primaryText}>Primary</Text>
        </View>
      )}
    </View>
  );
};

export default CardItem;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },

  brand: {
    fontSize: 16,
    fontWeight: "700",
  },

  number: {
    fontSize: 14,
    marginTop: 4,
  },

  expiry: {
    fontSize: 12,
    color: "#777",
    marginTop: 2,
  },

  primaryBadge: {
    backgroundColor: "#e6f7ec",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },

  primaryText: {
    color: "#28a745",
    fontSize: 11,
  },
});