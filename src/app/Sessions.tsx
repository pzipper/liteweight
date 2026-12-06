import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, View } from "react-native";
import { Appbar, Card, FAB, IconButton, useTheme } from "react-native-paper";

function Session(props: { date: Date }) {
    const theme = useTheme();

    const { date } = props;

    return (
        <Card style={styles.sessionCard}>
            <Card.Title
                title={new Intl.DateTimeFormat("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                }).format(date)}
                titleStyle={{
                    minHeight: 0,
                    paddingVertical: 0,
                    margin: 0,
                    fontWeight: "bold",
                }}
                right={(props) => (
                    <View
                        style={{
                            flex: 1,
                            justifyContent: "center",
                            alignItems: "center",
                            flexDirection: "row",
                        }}
                    >
                        <IconButton
                            icon="delete"
                            iconColor={theme.colors.onErrorContainer}
                            mode="contained"
                            containerColor={theme.colors.errorContainer}
                            borderless
                        />
                    </View>
                )}
            />
        </Card>
    );
}

export default () => {
    const router = useRouter();

    return (
        <>
            <Appbar.Header>
                <Appbar.Content
                    title="Sessions"
                    titleStyle={{ fontWeight: "bold" }}
                />
            </Appbar.Header>

            <ScrollView
                style={{
                    padding: 10,
                }}
            >
                <Session date={new Date()} />
                <Session date={new Date()} />
            </ScrollView>
            <FAB
                icon={require("@/assets/exercise.png")}
                style={[styles.fab, { borderRadius: 30 }]}
                onPress={() => router.push("/SessionEdit")}
            ></FAB>
        </>
    );
};

const styles = StyleSheet.create({
    fab: {
        position: "absolute",
        margin: 32,
        right: 0,
        bottom: 0,
    },
    sessionCard: {
        marginBottom: 10,
    },
});
