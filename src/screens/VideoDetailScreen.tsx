import { ImageBackground, StyleSheet, Text, View } from "react-native";
import Button from "../components/Button";

const VideoDetailScreen = ({ navigation, route }: any) => {
    const video = route.params.video;
    let artURL = undefined;
    if (video.Artwork) {
        let art = video.Artwork.ArtworkInfos.find((artwork: any) => artwork.Type === "fanart");
        if (art)
            artURL = "http://framework.lan:6544" + art.URL;
    }

    return (
        <ImageBackground
            source={{
                uri: artURL
            }}
            imageStyle={styles.image}
            style={styles.screenContainer}>
            <Text style={styles.videoTitle}>{video.Title}</Text>
            <Text style={styles.videoDescription}>{video.SubTitle}</Text>
            <View style={styles.buttonContainer}>
                <Button
                    buttonText="Watch Now"
                      pressFunction={() => navigation.navigate('VideoPlayback', { videoURL: video.videoURL })}
                />
                <Button
                    buttonText="Back"
                    pressFunction={() => navigation.goBack()}
                />
            </View>
        </ImageBackground>
    );
};

const styles = StyleSheet.create({
    image: {
        opacity: 1.0
    },
    screenContainer: {
        display: 'flex',
        height: '100%',
        justifyContent: 'center',
        padding: 10
    },
    videoTitle: {
        fontSize: 40,
        color: 'white',
        fontWeight: '700'
    },
    videoDescription: {
        color: 'white',
        fontSize: 20
    },
    buttonContainer: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginLeft: 30,
        width: '18%',
    },

});


export default VideoDetailScreen;
