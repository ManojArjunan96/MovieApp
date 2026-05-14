import React, { useRef } from 'react';
import {
    View,
    StyleSheet,
    TouchableOpacity,
    Text,
    StatusBar,
} from 'react-native';

import Video from 'react-native-video';
import { useNavigation } from '@react-navigation/native';

const VideoPlayerScreen = () => {
    const videoRef = useRef<any>(null);
    const navigation = useNavigation<any>();

    const openFullscreen = () => {
        videoRef.current?.presentFullscreenPlayer();
    };

    return (
        <View style={styles.container}>
            <StatusBar hidden />

            {/* CLOSE BUTTON */}
            <TouchableOpacity
                style={styles.closeButton}
                onPress={() => navigation.goBack()}
            >
                <Text style={styles.closeText}>✕</Text>
            </TouchableOpacity>

            <Video
                ref={videoRef}
                source={{
                    // uri: 'https://www.w3schools.com/html/mov_bbb.mp4',
                    uri: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_1MB.mp4',

                }}
                style={styles.video}
                controls
                resizeMode='contain'
                paused={false}
            />

            {/* <TouchableOpacity
                style={styles.button}
                onPress={openFullscreen}
            >
                <Text style={styles.buttonText}>
                    Open Fullscreen
                </Text>
            </TouchableOpacity> */}
        </View>
    );
};

export default VideoPlayerScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
        justifyContent: 'center',
    },

    closeButton: {
        position: 'absolute',
        top: 50,
        right: 20,
        zIndex: 999,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(0,0,0,0.6)',
        justifyContent: 'center',
        alignItems: 'center',
    },

    closeText: {
        color: '#fff',
        fontSize: 22,
        fontWeight: 'bold',
    },

    video: {
        width: '100%',
        height: 250,
    },

    button: {
        marginTop: 20,
        alignSelf: 'center',
        backgroundColor: '#2196F3',
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 8,
    },

    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});