import React, { useEffect, useRef } from "react";
import {
    StyleSheet, View,
    Pressable, Animated, Dimensions,
} from "react-native";

import { AppButton, Divider } from "@/components";
import { CONSTANTS } from "@/constants";
import { AppColors } from "@/theme";

type Props = {
  onClose: () => void;
  onViewPhoto: () => void;
  onEditPhoto: () => void;
};

const {
    VIEW_PROFILE_PHOTO,
    EDIT_PROFILE,
    CANCEL,
} = CONSTANTS.PROFILE_SCREEN;

const { height } = Dimensions.get("window");

const ProfileCardActionSheet = ({ onClose, onViewPhoto, onEditPhoto }: Props) => {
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
        }).start(() => onClose());
    };

    return (
        <View style={styles.modalContainer}>
            <Pressable style={styles.overlay} onPress={handleClose} />
            <Animated.View style={[
                styles.sheet,
                { transform: [{ translateY }] },
            ]}>
                <View>
                    <AppButton title={VIEW_PROFILE_PHOTO} style={styles.option}
                        textStyle={styles.optionText} onPress={() => {
                            handleClose();
                            setTimeout(onViewPhoto, 250);
                        }} />
                    <Divider width={'100%'} thickness={0.3} />

                    <AppButton title={EDIT_PROFILE}
                        style={styles.option} textStyle={styles.optionText} onPress={() => {
                            handleClose();
                            setTimeout(onEditPhoto, 250);
                        }} />
                </View>
            </Animated.View>
        </View>
    );
};

export default ProfileCardActionSheet;

// ================= STYLES =================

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
        height: "18%",
        backgroundColor: "#fff",
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingTop: 20,
        paddingBottom: 20,
        justifyContent: "space-between",
    },

    option: {
    },

    optionText: {
        color: AppColors.accent,
    },
});