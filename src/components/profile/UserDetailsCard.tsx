import React, { useState, useEffect, useContext } from "react";
import {
  View,
  Image,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Pressable, Linking
} from 'react-native';

import { ProfileIcons } from '@/assets';
import {
  AppIcon, CommonText, ProfileCardActionSheet,
  ProfileImagePickerSheet, ShowAppAlert, showToast
} from '@/components';
import { CONSTANTS } from '@/constants';
import { AppColors } from '@/theme';
import { launchImageLibrary } from 'react-native-image-picker';
import { request, PERMISSIONS, RESULTS } from 'react-native-permissions';
import { Platform } from 'react-native';
import { ProfileContext } from "@/context";
const {
  USER_NAME,
  EMAIL,
  PHONE,
} = CONSTANTS.PROFILE_SCREEN;


const UserDetailsCard = () => {
  const [sheetVisible, setSheetVisible] = useState(false);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [editSheetVisible, setEditSheetVisible] = useState(false);
  const { profileImage, setProfileImage } = useContext(ProfileContext);

  useEffect(() => {
    Image.prefetch(Image.resolveAssetSource(ProfileIcons.userDefault).uri);
  }, []);


  const handleGallery = async () => {
  try {
    let permission;

    if (Platform.OS === "ios") {
      permission = await request(PERMISSIONS.IOS.PHOTO_LIBRARY);
    } else {
      permission = await request(PERMISSIONS.ANDROID.READ_MEDIA_IMAGES);
    }

    if (permission === RESULTS.GRANTED || permission === RESULTS.LIMITED) {
      openGallery();
      return;
    }

    if (permission === RESULTS.DENIED) {
      setTimeout(() => {
        ShowAppAlert({
          title: "Permission Required",
          message:
            "We need access to your gallery to select a profile picture.",
          buttons: [{ text: "OK" }],
        });
      }, 200);
      return;
    }

    if (permission === RESULTS.BLOCKED) {
      setTimeout(() => {
        ShowAppAlert({
          title: "Permission Blocked",
          message:
            "You have permanently denied access. Please enable it from settings.",
          buttons: [
            { text: "Cancel", style: "cancel" },
            {
              text: "Open Settings",
              onPress: () => Linking.openSettings(),
            },
          ],
        });
      }, 100);
      return;
    }
  } catch (err) {
    console.log(err);
  }
};

  const openGallery = () => {
  launchImageLibrary(
    {
      mediaType: "photo",
      quality: 0.7,
    },
    (response) => {
      if (response.didCancel) return;

      if (response.errorCode) {
        console.log(response.errorMessage);
        return;
      }

      const uri = response.assets?.[0]?.uri;

      if (uri) {
        setProfileImage({ uri });
      }
    }
  );
};

  return (
    <>
      <View style={styles.container}>
        <View style={styles.imageWrapper}>
          <Image source={profileImage || ProfileIcons.userDefault} 
          defaultSource={ProfileIcons.userDefault} style={styles.image}/>

          <TouchableOpacity
            style={styles.cameraBtn}
            activeOpacity={0.7}
            onPress={() => {
              setSheetVisible(true);
            }}
          >
            <AppIcon name='camera' size={18} color={AppColors.icon_white} />
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <CommonText style={styles.name}>{USER_NAME}</CommonText>
          <CommonText style={styles.email}>{EMAIL}</CommonText>
          <CommonText style={styles.email}>{PHONE}</CommonText>
        </View>
      </View>

      <Modal transparent visible={sheetVisible} statusBarTranslucent>
        <ProfileCardActionSheet
          onClose={() => setSheetVisible(false)}
          onViewPhoto={() => {
            setSheetVisible(false);
            setTimeout(() => setPreviewVisible(true), 250); // wait for close animation
          }}
          onEditPhoto={() => {
            setSheetVisible(false);
            setTimeout(() => setEditSheetVisible(true), 250);
          }}
        />
      </Modal>

      <Modal
        transparent
        visible={previewVisible}
        animationType="fade"
        statusBarTranslucent
      >
        <Pressable
          style={previewStyles.overlay}
          onPress={() => setPreviewVisible(false)}
        >
          <Image
            source={profileImage || ProfileIcons.userDefault}
            style={previewStyles.image}
            resizeMode="cover"
          />
        </Pressable>
      </Modal>

      <Modal
        transparent
        visible={editSheetVisible}
        animationType="fade"
        statusBarTranslucent
      >
        <ProfileImagePickerSheet
          onClose={() => setEditSheetVisible(false)}
          onCamera={() => {
            setEditSheetVisible(false);
            setTimeout(() => {}, 200);
            showToast('coming soon...');
            console.log("Open Camera");
          }}
          onGallery={() => {
            setEditSheetVisible(false);
            setTimeout(() => {handleGallery();}, 400);
            console.log("Open Gallery");
          }}
        />
      </Modal>
    </>
  );
};

export default UserDetailsCard;



// ================= STYLES =================

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    width: "100%",
    marginTop: 40,
    paddingHorizontal: 20,
  },

  imageWrapper: {
    position: "relative",
  },

  image: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: AppColors.profilePic_Border_Color,
    backgroundColor: AppColors.profilePic_BG_Color,
    zIndex: 1
  },

  cameraBtn: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: 'rgb(159, 116, 73)',
    padding: 6,
    borderRadius: 20,
    elevation: 5,
    zIndex: 2
  },

  card: {
    width: "100%",
    backgroundColor: AppColors.cardTitleColor,
    borderRadius: 16,
    paddingTop: 60,
    paddingBottom: 24,
    alignItems: "center",
    marginTop: -40,
  },

  name: {
    fontSize: 20,
    fontWeight: "600",
    color: "#2e2d2d",
  },

  email: {
    fontSize: 16,
    color: "#555",
    marginTop: 5,
  },

  // MODAL
  modalContainer: {
    flex: 1,
    justifyContent: "flex-end",
  },

  overlay: {
    backgroundColor: "rgba(0,0,0,0.4)",
  },
});

const previewStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  image: {
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: AppColors.profilePic_BG_Color
  },
});