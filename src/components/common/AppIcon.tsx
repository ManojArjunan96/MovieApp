import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import { ICONS, IconKey } from "@/constants";

type Props = {
  name: IconKey;
  size?: number;
  color?: string;
};

const AppIcon = ({ name, size = 24, color = "#000" }: Props) => {
  const icon = ICONS[name];

  if (!icon) {
    console.warn("Invalid icon key:", name);
    return (
      <MaterialCommunityIcons
        name="alert-circle-outline"
        size={size}
        color="red"
      />
    );
  }

  if (icon.type === "mc") {
    return (
      <MaterialCommunityIcons
        name={icon.name}
        size={size}
        color={color}
      />
    );
  }

  return (
    <MaterialIcons
      name={icon.name}
      size={size}
      color={color}
    />
  );
};

export default AppIcon;
