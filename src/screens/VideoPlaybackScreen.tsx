import { StyleSheet, Text, View } from "react-native";

const VideoPlaybackScreen = () => {
    return (
        <View>
            <Text>Player Placeholder</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    playerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    playerPlaceholder: {
        color: 'white',
        fontSize: 30,
    }
});

export default VideoPlaybackScreen;
