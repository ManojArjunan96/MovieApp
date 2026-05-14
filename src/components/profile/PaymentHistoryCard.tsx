import React from "react";
import { View, Text, StyleSheet } from "react-native";
import MaterialIcons from "@react-native-vector-icons/material-icons";

type Props = {
  title: string;
  date: string;
  amount: string;
  status: "Paid" | "Pending" | "Failed";
};

const PaymentHistoryCard = ({ title, date, amount, status }: Props) => {

  const getStatusConfig = () => {
    switch (status) {
      case "Paid":
        return {
          icon: "beenhere",
          color: "#14e614",
        };
      case "Pending":
        return {
          icon: "pending",
          color: "#ff9800",
        };
      case "Failed":
        return {
          icon: "gpp-bad",
          color: "#f44336",
        };
      default:
        return {
          icon: "help-outline",
          color: "#999",
        };
    }
  };

  const { icon, color } = getStatusConfig();

  return (
    <View style={styles.card}>
      <View style={styles.left}>
        <MaterialIcons name={icon as any} size={28} color={color} />
        
        <View style={styles.textContainer}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.date}>{date}</Text>
        </View>
      </View>

      <View style={styles.right}>
        <Text style={styles.amount}>{amount}</Text>
        <Text style={[styles.status, { color }]}>{status}</Text>
      </View>
    </View>
  );
};

export default PaymentHistoryCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginTop: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 2,
  },

  left: {
    flexDirection: "row",
    alignItems: "center",
  },

  textContainer: {
    marginLeft: 10,
  },

  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#222",
  },

  date: {
    fontSize: 13,
    color: "#777",
    marginTop: 2,
  },

  right: {
    alignItems: "flex-end",
  },

  amount: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },

  status: {
    fontSize: 13,
    color: "#2e7d32",
    marginTop: 2,
  },
});