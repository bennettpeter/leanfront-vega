import { useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface IProps {
    title: string;
    imgURL: string;
    description: string;
    PressFunction: Function;
}

const VideoCard = (video: IProps) => {
    const [focused, setFocused] = useState(false);
    return (
        <TouchableOpacity accessibilityHint="TODO" role="button" activeOpacity={1.0}
            style={[styles.videoCardContainer, focused ? styles.focused : styles.unfocused]}
            onPress={() => video.PressFunction()}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
        >
            <Image aria-label="TODO"
                style={styles.videoImage}
                source={{
                    uri: video.imgURL,
                }}
            />
            <View style={styles.videoTextContainer}>
                <Text style={styles.videoTitle}>{video.title}</Text>
                <Text style={styles.videoDescription}>{video.description}</Text>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    videoCardContainer: {
        height: 120,
        width: 180,
        margin: 10,
        borderWidth: 1,
        borderColor: 'white',
        borderRadius: 5,
    },
    unfocused: {
        borderWidth: 1,
        borderColor: 'white',
    },
    focused: {
        borderWidth: 5,
        borderColor: "yellow",
    },
    videoTextContainer: {
        height: '25%',
        display: 'flex',
        justifyContent: 'space-around',
        padding: 2,
    },
    videoImage: {
        height: '70%',
    },
    videoTitle: {
        fontSize: 10,
        fontWeight: 'bold',
        color: 'white',
    },
    videoDescription: {
        fontSize: 10,
        color: 'white',
    },
});

export default VideoCard;
