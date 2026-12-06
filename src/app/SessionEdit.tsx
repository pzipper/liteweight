import { darkTheme } from "@/theme";
import { Stack, useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, View } from "react-native";
import {
    Appbar,
    Button,
    Card,
    Chip,
    DataTable,
    IconButton,
    Modal,
    PaperProvider,
    Portal,
    Text,
    TextInput,
    useTheme,
} from "react-native-paper";
import { DatePickerModal } from "react-native-paper-dates";
import { CalendarDate } from "react-native-paper-dates/lib/typescript/Date/Calendar";

const ExerciseCardSet = (props: {
    idx: number;
    id: number;
    sets: any;
    setSets: any;
}) => {
    const { idx, id, sets, setSets } = props;

    const [reps, setReps] = useState(0);
    const [weight, setWeight] = useState(0);

    return (
        <DataTable.Row style={{ alignItems: "center", borderBottomWidth: 0 }}>
            <DataTable.Cell>
                <Chip
                    style={{ maxHeight: 50 }}
                    onLongPress={() => {
                        setSets(sets.filter((set: any) => set.id !== id));
                    }}
                >
                    {idx + 1}
                </Chip>
            </DataTable.Cell>
            <DataTable.Cell numeric>
                <View style={{ flex: 1, paddingHorizontal: 15 }}>
                    <TextInput
                        inputMode="numeric"
                        label="lbs"
                        mode="outlined"
                        value={weight.toString()}
                        maxLength={6}
                        style={{
                            maxHeight: 50,
                            padding: 0,
                        }}
                        onChangeText={(event) => {
                            const value = parseInt(event, 10);
                            setWeight(Number.isNaN(value) ? 0 : value);
                        }}
                    />
                </View>
            </DataTable.Cell>
            <DataTable.Cell numeric>
                <View style={{ flex: 1, paddingHorizontal: 15 }}>
                    <TextInput
                        inputMode="numeric"
                        label="reps"
                        mode="outlined"
                        maxLength={6}
                        style={{
                            maxHeight: 50,
                            padding: 0,
                        }}
                        onChangeText={(event) => {
                            const value = parseInt(event, 10);
                            setReps(Number.isNaN(value) ? 0 : value);
                        }}
                        value={reps.toString()}
                    />
                </View>
            </DataTable.Cell>
        </DataTable.Row>
    );
};

const ExerciseCard = (props: {}) => {
    const [sets, setSets] = useState<{ id: number }[]>([{ id: 0 }]);
    const [setKey, setSetKey] = useState(1);

    return (
        <Card
            style={{
                marginBottom: 10,
                padding: 10,
            }}
            onLongPress={() => {
                console.log("LONGPRESS");
            }}
        >
            <Card.Title
                title="Bench Press"
                titleStyle={{
                    minHeight: 0,
                    paddingVertical: 0,
                    margin: 0,
                    fontWeight: "bold",
                }}
            />
            <DataTable style={{ marginTop: -20 }}>
                <DataTable.Header
                    style={{ borderBottomWidth: 0, marginBottom: -15 }}
                >
                    <DataTable.Title>Set</DataTable.Title>
                </DataTable.Header>
                {/* List exercises */}
                {sets.map((set, idx) => (
                    <ExerciseCardSet
                        key={set.id}
                        id={set.id}
                        idx={idx}
                        sets={sets}
                        setSets={setSets}
                    ></ExerciseCardSet>
                ))}
            </DataTable>
            <Button
                mode="outlined"
                icon="plus"
                style={{ marginTop: 10 }}
                onPress={() => {
                    setSets([...sets, { id: setKey }]);
                    setSetKey(setKey + 1);
                    console.log(setKey);
                }}
            >
                Set
            </Button>
        </Card>
    );
};

const ExerciseEditor = () => {
    const theme = useTheme();

    return (
        <>
            <ExerciseCard />
        </>
    );
};

const SessionEditor = () => {
    const router = useRouter();
    const theme = useTheme();
    const [date, setDate] = useState<CalendarDate>(new Date());
    const [open, setOpen] = useState(false);

    const [exercises, setExercises] = useState<any[]>([]);
    const [exerciseKey, setExerciseKey] = useState(0);

    return (
        <>
            <Appbar.Header>
                <Appbar.Action icon="close" onPress={() => router.back()} />
                <Appbar.Content
                    title="Edit Session"
                    titleStyle={{ fontWeight: "bold" }}
                />
                <Appbar.Action
                    icon="thumb-up-outline"
                    color={theme.colors.primary}
                />
            </Appbar.Header>

            <ScrollView
                style={{
                    padding: 10,
                    backgroundColor: theme.colors.background,
                }}
            >
                <Button
                    onPress={() => setOpen(true)}
                    buttonColor={theme.colors.elevation.level2}
                    mode="outlined"
                    icon="calendar"
                    style={{ marginBottom: 10 }}
                >
                    Date
                </Button>
                <DatePickerModal
                    locale="en"
                    mode="single"
                    visible={open}
                    animationType="none"
                    onDismiss={() => {
                        setOpen(false);
                    }}
                    date={date}
                    onConfirm={(params) => {
                        setOpen(false);
                        setDate(params.date);
                    }}
                    placeholder="Session Date"
                />
                {exercises.map((exercise) => (
                    <ExerciseEditor key={exercise.key}></ExerciseEditor>
                ))}
                {/*<ExerciseEditor />*/}
                <Button
                    icon="plus"
                    mode="contained"
                    onPress={() => {
                        setExercises([...exercises, { key: exerciseKey }]);
                        setExerciseKey(exerciseKey + 1);
                    }}
                    style={{ marginBottom: 100 }}
                >
                    Exercise
                </Button>
            </ScrollView>
        </>
    );
};

export default () => {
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
                <SessionEditor />
            </PaperProvider>
        </>
    );
};
