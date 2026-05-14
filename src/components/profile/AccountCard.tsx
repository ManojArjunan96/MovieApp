import React from "react";
import { View, Text, StyleSheet } from "react-native";
import MaterialIcons from "@react-native-vector-icons/material-icons";
import { AppButton } from "@/components";
import { LinkedAccount } from "@/models";

interface Props {
  account: LinkedAccount;
  onLink: (id: LinkedAccount["id"]) => void;
  onUnlink: (id: LinkedAccount["id"]) => void;
}

const AccountCard: React.FC<Props> = ({ account, onLink, onUnlink }) => {
  const { title, icon, color, isConnected, id } = account;

  return (
    <View style={styles.card}>
      <View style={styles.accountRow}>
        <MaterialIcons name={icon} size={30} color={color} />
        <View style={styles.textContainer}>
          <Text style={styles.accountTitle}>{title}</Text>
          <Text style={styles.subtitle}>
            {isConnected ? "Connected" : "Not Connected"}
          </Text>
        </View>
      </View>

      <AppButton
        title={isConnected ? "Unlink" : "Link"}
        variant={isConnected ? "danger" : "outline"}
        size="small"
        style={{ width: 100 }}
        onPress={() =>
          isConnected ? onUnlink(id) : onLink(id)
        }
      />
    </View>
  );
};

export default AccountCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginTop: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 2,
  },
  accountRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  textContainer: {
    marginLeft: 12,
  },
  accountTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#222",
  },
  subtitle: {
    fontSize: 13,
    color: "#777",
    marginTop: 2,
  },
});