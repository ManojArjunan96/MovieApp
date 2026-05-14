import React, { useRef, useEffect, useState } from "react";
import {
    View, Text, Modal, Image,
    StyleSheet, Animated, PanResponder, Dimensions, ScrollView
} from "react-native";
import { Cast } from "../../../models/movie.model";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import { getAge, formatDate } from "../../../utils";

interface Props {
    visible: boolean;
    person: Cast | null;
    onClose: () => void;
}

const SCREEN_HEIGHT = Dimensions.get("window").height;
const SHEET_HEIGHT = SCREEN_HEIGHT * 0.55;

export default function CastDetailsModel({ visible, person, onClose }: Props) {
    const [imageError, setImageError] = useState(false);
    const translateY = useRef(new Animated.Value(SHEET_HEIGHT)).current;

    // open / close animation
    useEffect(() => {
        if (visible) {
            Animated.spring(translateY, {
                toValue: 0,
                useNativeDriver: true,
            }).start();
        } else {
            Animated.timing(translateY, {
                toValue: SHEET_HEIGHT,
                duration: 250,
                useNativeDriver: true,
            }).start();
        }
    }, [visible]);

    const panResponder = useRef(
        PanResponder.create({
            onMoveShouldSetPanResponder: (_, g) => g.dy > 5,

            onPanResponderMove: (_, g) => {
                if (g.dy > 0) {
                    translateY.setValue(g.dy);
                }
            },

            onPanResponderRelease: (_, g) => {
                if (g.dy > 150) {

                    Animated.timing(translateY, {
                        toValue: SHEET_HEIGHT,
                        duration: 250,
                        useNativeDriver: true,
                    }).start(() => onClose());

                } else {

                    Animated.spring(translateY, {
                        toValue: 0,
                        useNativeDriver: true,
                    }).start();

                }
            },
        })
    ).current;

    if (!person) return null;

    return (
        <Modal transparent visible={visible} animationType="fade">
            <View style={styles.overlay}>

                {/* Tap outside to close */}
                <View style={styles.backdrop} onTouchEnd={onClose} />
                <Animated.View
                    {...panResponder.panHandlers}
                    style={[
                        styles.sheet,
                        { transform: [{ translateY }] },
                    ]} >

                    <View style={styles.handleWrapper}>
                        <View style={styles.handle} />
                    </View>

                    <ScrollView 
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{
                            alignItems: "center",
                            paddingHorizontal: 20   // ⭐ global left/right spacing
                        }}
                    >
                        {/* Actor Image */}
                        <View style={styles.imageWrapper}>
                            {!person.image || imageError ? (
                                <MaterialIcons name="person" size={90} color="#999" />
                            ) : (
                                <Image
                                    source={{
                                        uri: person.image.medium ?? person.image.original,
                                    }}
                                    style={styles.image}
                                    resizeMode="cover"
                                    onError={() => setImageError(true)}
                                />
                            )}
                        </View>

                        {/* Actor Name */}
                        <Text style={styles.name}>{person.name}</Text>

                        {/* Character Name */}
                        {person.character?.name && (
                            <Text style={styles.character}>
                                (as {person.character.name})
                            </Text>
                        )}

                        {/* Tags */}
                        <View style={styles.tagsContainer}>
                            {person.character?.name && (
                                <View style={styles.tag}>
                                    <Text style={styles.tagText}>Actor</Text>
                                </View>
                            )}

                            {person.voice && (
                                <View style={styles.tag}>
                                    <Text style={styles.tagText}>Voice Actor</Text>
                                </View>
                            )}

                            {person.self && (
                                <View style={styles.tag}>
                                    <Text style={styles.tagText}>Self Appearance</Text>
                                </View>
                            )}
                        </View>

                        {/* Actor Info Card */}
                        <View style={styles.card}>
                            <View style={styles.row}>
                                <Text style={styles.label}>Gender</Text>
                                <Text style={styles.value}>{person.gender}</Text>
                            </View>

                            <View style={styles.row}>
                                <Text style={styles.label}>Birthday</Text>
                                <Text style={styles.value}>{formatDate(person.birthday)}</Text>
                            </View>

                            <View style={styles.row}>
                                <Text style={styles.label}>Age</Text>
                                <Text style={styles.value}>{getAge(person.birthday)}</Text>
                            </View>

                            <View style={styles.row}>
                                <Text style={styles.label}>Nationality</Text>
                                <Text style={styles.value}>{person.country?.name}</Text>
                            </View>

                            <View style={[styles.row, {borderBottomWidth: 0}]}>
                                <Text style={styles.label}>Timezone</Text>
                                <Text style={styles.value}>{person.country?.timezone}</Text>
                            </View>
                        </View>
                    </ScrollView>

                </Animated.View>

            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: "flex-end",
    },

    backdrop: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.4)",
    },

    sheet: {
        position: "absolute",
        bottom: 0,
        width: "100%",
        height: SHEET_HEIGHT,
        backgroundColor: 'rgb(28, 28, 38)',
        borderTopLeftRadius: 25,
        borderTopRightRadius: 25,
        padding: 10,
        alignItems: "center",
    },

    handleWrapper: {
        width: "100%",
        alignItems: "center",
        marginBottom: 10,
    },

    handle: {
        width: 40,
        height: 5,
        backgroundColor: "#ccc",
        borderRadius: 10,
    },

    imageWrapper: {
        marginTop: 10,
        borderWidth: 1.5,
        borderColor: "#cec0c0",
        marginBottom: 6,
        width: 165,
        height: 165,
        borderRadius: 82.5,
        alignItems: "center",
        justifyContent: "center",
        alignSelf: "center",
        // overflow: "hidden",
    },

    image: {
        width: 150,
        height: 150,
        borderRadius: 75,
    },

    name: {
        fontSize: 20,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 5,
        color: "#e0dbdb"
    },

    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: "100%",
        paddingVertical: 8,
        borderBottomWidth: 0.5,
        borderColor: "#ddd",
    },

    label: {
        fontWeight: "500",
        color: "#ede1e1",
    },
     value: {
        fontWeight: "600",
        // color: "#9f9c9c",
        color: "#ede1e1",
    },

    character: {
        fontSize: 16,
        color: "#9f9c9c",
        textAlign: "center",
    },

    card: {
        width: "100%",
        marginTop: 20,
        marginBottom: 20,
        padding: 16,
        borderRadius: 14,
        backgroundColor: "#8c7fb1",
    },
   
    sectionTitle: {
        fontSize: 18,
        fontWeight: "700",
        marginBottom: 10,
    },

    characterCard: {
        marginTop: 20,
        alignItems: "center",
    },

    characterImage: {
        width: 90,
        height: 120,
        borderRadius: 10,
    },

    characterName: {
        marginTop: 8,
        fontWeight: "600",
    },

    tagsContainer: {
        // width: "100%",
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "center",
        marginTop: 20,
        gap: 10
    },

    tag: {
        backgroundColor: "#eee",
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 20
    },

    tagText: {
        fontSize: 13,
        fontWeight: "600",
        color: "#444"
    },

    noTags: {
        color: "#888",
        marginTop: 10
    }
});