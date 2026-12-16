import { StyleSheet, View } from "react-native";
import { LandingScreen, VideoDetailScreen, VideoPlaybackScreen } from "./screens";
import React from "react";
import { DefaultTheme, NavigationContainer } from '@amazon-devices/react-navigation__native';
import { createStackNavigator } from '@amazon-devices/react-navigation__stack';

const AppTheme = {
    ...DefaultTheme,
    colors: {
        ...DefaultTheme.colors,
        background: '#232F3E',
        text: 'white'
    }
};

export const App = () => {
    const Stack = createStackNavigator();
    return (
        // <View style={styles.container}>
        //   <LandingScreen />
        // </View>
        <NavigationContainer theme={AppTheme}>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                <Stack.Screen name="Landing" component={LandingScreen} />
                <Stack.Screen name="VideoDetail" component={VideoDetailScreen} />
                <Stack.Screen name='VideoPlayback' component={VideoPlaybackScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#232F3E',
    },
});