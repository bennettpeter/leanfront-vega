import { useEffect, useState } from "react";
import { ScheduleOrProgram } from "../data/program.interface";
import { FlatList, StyleSheet } from "react-native";
import { Text } from "react-native";
import { TVFocusGuideView } from "@amazon-devices/react-native-kepler";
import { Header, VideoCard } from "../components";

const url = "http://framework.lan:6544/Dvr/GetRecordedList";


const LandingScreen = ({navigation}: any) => {
    const [defaultVideos, setDefaultVideos] = useState<ScheduleOrProgram[]>();
    const [cookingVideos, setCookingVideos] = useState<ScheduleOrProgram[]>();

    const getAllVideos = () => {
        // console.log("fetching")
        fetch(url, { headers: { "Accept": "application/json" } }).then(response => response.json())
            .then(data => {
                // console.table(data)
                const defaults = data.ProgramList.Programs.filter((program: ScheduleOrProgram) => program.Recording.RecGroup === "Default");
                const cooking = data.ProgramList.Programs.filter((program: ScheduleOrProgram) => program.Recording.RecGroup === "Cooking");
                setDefaultVideos(defaults);
                setCookingVideos(cooking);
            })
            .catch(error => {
                console.error("Error fetching videos:", error);
            });
    }
    // console.table(defaultVideos);
    // console.table(cookingVideos);
    useEffect(() => {
        getAllVideos();
    }, []);

    return (
        <>
            <Header />
            <TVFocusGuideView autoFocus={true}>
                <Text style={styles.categoryTitle}>Default</Text>
                <FlatList aria-label="TODO"
                    style={styles.flatList}
                    horizontal
                    accessibilityHint="TODO"
                    role="list"
                    data={defaultVideos}
                    renderItem={({ item }) => (
                        <VideoCard
                            key={item.Recording.RecordedId.toString()}
                            title={item.Title}
                            imgURL={"http://framework.lan:6544/Content/GetPreviewImage?RecordedId=" + item.Recording.RecordedId}
                            description={item.SubTitle}
                            PressFunction={() => navigation.navigate("VideoDetail", { video: item })}
                        />
                    )}
                    keyExtractor={(item) => item.Recording.RecordedId.toString()}
                />
            </TVFocusGuideView>
            <TVFocusGuideView autoFocus={true}>
                <Text style={styles.categoryTitle}>Cooking</Text>
                <FlatList aria-label="TODO"
                    style={styles.flatList}
                    horizontal
                    accessibilityHint="TODO"
                    role="list"
                    data={cookingVideos}
                    renderItem={({ item }) => (
                        <VideoCard
                            title={item.Title}
                            imgURL={"http://framework.lan:6544/Content/GetPreviewImage?RecordedId=" + item.Recording.RecordedId}
                            description={item.SubTitle}
                            PressFunction={() => navigation.navigate("VideoDetail", { video: item })}
                        />
                    )}
                    keyExtractor={(item) => item.Recording.RecordedId.toString()}
                />
            </TVFocusGuideView>

            {/* <VideoCard title={"7 News"} imgURL={"http://framework.lan:6544/Content/GetPreviewImage?RecordedId=27"} description={"News"} /> */}
        </>
    );

};

const styles = StyleSheet.create({
    flatList: {
        padding: 10,
    },
    itemContainer: {
        margin: 10,
    },
    categoryTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'white',
        marginLeft: 30,
    },
});





export default LandingScreen;