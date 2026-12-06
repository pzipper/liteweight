import AsyncStorage from "@react-native-async-storage/async-storage";
import { z } from "zod";

export const StoreSchema = z.object({
    exercises: z.array(
        z.object({
            name: z.string(),
        }),
    ),
});
export type Store = z.infer<typeof StoreSchema>;

export const loadStore = async (): Promise<Store | undefined> => {
    try {
        const jsonValue = await AsyncStorage.getItem("liteweightData");
        if (jsonValue != null) {
            return StoreSchema.parse(JSON.parse(jsonValue));
        } else {
            return initStore();
        }
    } catch (e) {
        console.error("Failed to load data", e);
        return undefined;
    }
};

export const saveStore = async (data: Store) => {
    try {
        AsyncStorage.setItem("liteweightData", JSON.stringify(data));
    } catch (e) {
        console.error("Failed to save data", e);
        return undefined;
    }
};

const initStore = () => {
    return {
        exercises: [],
    };
};
