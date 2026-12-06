import { Stack } from "expo-router";
import { BottomNavigation, PaperProvider, useTheme } from "react-native-paper";

import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import Exercises from "./Exercises";
import Sessions from "./Sessions";
import { darkTheme } from "@/theme";

export default function Index() {
    const [index, setIndex] = useState(0);
    const [routes] = useState([
        {
            key: "sessions",
            title: "Sessions",
            focusedIcon: "pulse",
        },
        { key: "exercises", title: "Exercises", focusedIcon: "run" },
    ]);

    const renderScene = BottomNavigation.SceneMap({
        sessions: Sessions,
        exercises: Exercises,
    });

    return (
        <>
            <Stack.Header hidden />
            <Stack.Screen
                options={{
                    contentStyle: {
                        backgroundColor: darkTheme.colors.background,
                    },
                }}
            />
            <PaperProvider theme={darkTheme}>
                <BottomNavigation
                    navigationState={{ index, routes }}
                    onIndexChange={setIndex}
                    renderScene={renderScene}
                ></BottomNavigation>
            </PaperProvider>
        </>
    );
}
