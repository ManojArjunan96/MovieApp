
import { Alert } from "react-native";

type AlertOptions = {
  title: string;
  message: string;
  buttons?: {
    text: string;
    style?: "default" | "cancel" | "destructive";
    onPress?: () => void;
  }[];
};

export const ShowAppAlert = ({ title, message, buttons }: AlertOptions) => {
  Alert.alert(title, message, buttons);
};

function anyHome() {

}