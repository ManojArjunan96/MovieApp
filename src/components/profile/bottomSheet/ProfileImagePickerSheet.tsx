import React, { useEffect, useRef } from "react";
import {
    StyleSheet, View,
    Pressable, Animated, Dimensions,
} from "react-native";
import { AppIcon, CommonText } from "@/components";
import { AppColors } from "@/theme";
import { CONSTANTS } from "@/constants";

const { height } = Dimensions.get("window");

type Props = {
    onClose: () => void;
    onCamera: () => void;
    onGallery: () => void;
};

const ProfileImagePickerSheet = ({
    onClose,
    onCamera,
    onGallery,
}: Props) => {
    const translateY = useRef(new Animated.Value(height)).current;

    useEffect(() => {
        Animated.timing(translateY, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
        }).start();
    }, []);

    const handleClose = () => {
        Animated.timing(translateY, {
            toValue: height,
            duration: 250,
            useNativeDriver: true,
        }).start(onClose);
    };

    return (
        <View style={styles.modalContainer}>
            <Pressable style={styles.overlay} onPress={handleClose} />

            <Animated.View
                style={[styles.sheet, { transform: [{ translateY }] }]}>
                <CommonText size={18} color={AppColors.textBlack} style={{fontWeight: 'bold'}}>
                     {CONSTANTS.PROFILE_SCREEN.OPEN_WITH} </CommonText>
                <View style={styles.row}>
                    <View style={styles.iconWithTextBG}>
                    <Pressable style={styles.iconBox} onPress={onCamera}>
                        <AppIcon name="camera" size={28} color={AppColors.accent} />
                    </Pressable>
                    <CommonText>Camera</CommonText>
                    </View>

                     <View style={styles.iconWithTextBG}>
                    <Pressable style={styles.iconBox} onPress={onGallery}>
                        <AppIcon name="gallery" size={28} color={AppColors.accent} />
                    </Pressable>
                    <CommonText>Gallery</CommonText>
                    </View>
                </View>
            </Animated.View>
        </View>
    );
};

export default ProfileImagePickerSheet;

const styles = StyleSheet.create({
    modalContainer: {
        flex: 1,
        justifyContent: "flex-end",
    },

    overlay: {
        ...StyleSheet.absoluteFill,
        backgroundColor: "rgba(0,0,0,0.4)",
    },

    sheet: {
        width: "100%",
        height: "22%",
        backgroundColor: "#fff",
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        marginTop: 20,
        paddingTop: 20,
        paddingLeft: 20,
    },

    row: {
        marginTop: 30,
        paddingLeft: 20,
        gap: 30,
        flexDirection: "row",
        justifyContent: 'flex-start',
    },

    iconWithTextBG: {
        flexDirection:'column',
        alignItems: 'center',
        alignSelf: 'center',
        gap: 6
    },

    iconBox: {
        alignItems: "center",
        justifyContent: "center",
        padding: 15,
        borderRadius: 50,
        backgroundColor: "#f2f2f2",
    },
});