import { loadStore } from "@/store";
import { Stack } from "expo-router";

export var dataStore = loadStore();

export default function RootLayout() {
    return (
        <Stack>
            <Stack.Screen name="index" options={{ title: "Workouts" }} />
        </Stack>
    );
}
