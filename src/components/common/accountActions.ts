import { ShowAppAlert } from "./AppAlert";

export const handleUnlinkAccount = (
  provider: string,
  onSuccess?: () => void
) => {
  ShowAppAlert({
  title: "Unlink Account",
  message: `Are you sure you want to unlink ${provider}?`,
  buttons: [
    {
      text: "Cancel",
      style: "cancel",
      onPress: () => {
        console.log("User cancelled unlink");
      },
    },
    {
      text: "Unlink",
      style: "destructive",
      onPress: async () => {
        try {
          console.log(`${provider} unlinking...`);

          // simulate API
          // await fakeApiCall();

          console.log(`${provider} account unlinked`);
          onSuccess?.();
        } catch (e) {
          console.log("Unlink failed");
        }
      },
    },
  ],
});
};

export const handleLinkAccount = (
  provider: string,
  onSuccess?: () => void
) => {
  console.log(`Linking ${provider} account`);

  // API call / OAuth logic later
  onSuccess?.();
};