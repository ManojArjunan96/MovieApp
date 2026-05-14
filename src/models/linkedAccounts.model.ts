import MaterialIcons from "@react-native-vector-icons/material-icons";

export type IconName = React.ComponentProps<typeof MaterialIcons>["name"];
export type AccountProvider = "Google" | "Apple" | "Facebook";

export interface LinkedAccount {
  id: AccountProvider;
  title: string;
  icon: IconName;
  color: string;
  isConnected: boolean;
}

export const linkedAccountsData: LinkedAccount[] = [
  {
    id: "Google",
    title: "Google",
    icon: "account-circle",
    color: "#DB4437",
    isConnected: true,
  },
  {
    id: "Apple",
    title: "Apple",
    icon: "phone-iphone",
    color: "#000",
    isConnected: true,
  },
  {
    id: "Facebook",
    title: "Facebook",
    icon: "public",
    color: "#1877F2",
    isConnected: false,
  },
];