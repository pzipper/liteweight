import { Appbar, Card, useTheme } from "react-native-paper";
import {
    ChartKitProvider,
    createChartPreset,
    LineChart,
} from "react-native-chart-kit/v2";
import { ScrollView } from "react-native";
import React from "react";

const ProgressChart = (props: {
    data: { date: string; weight: number; reps: number }[];
}) => {
    let theme = useTheme();
    let { data } = props;

    const [cardWidth, setCardWidth] = React.useState(0);

    return (
        <Card
            onLayout={(event) => setCardWidth(event.nativeEvent.layout.width)}
        >
            <LineChart
                data={data}
                xKey="date"
                yKeys={["weight", "reps"]}
                width={cardWidth}
                height={200}
                showVerticalGridLines
                showHorizontalGridLines
                interaction={{
                    mode: "scrub",
                }}
                tooltip={{
                    shared: true,
                    anchor: "pointer",
                    placement: "above",
                    offset: 18,
                    positionAnimationDuration: 150,
                }}
                theme={{
                    background: theme.colors.elevation.level2,
                    plotBackground: theme.colors.elevation.level2,
                    grid: theme.colors.outlineVariant,
                    mutedText: theme.colors.onSurfaceDisabled,
                    text: theme.colors.onSurface,
                    tooltip: {
                        background: theme.colors.elevation.level3,
                    },
                }}
            />
        </Card>
    );
};

export default () => {
    const theme = useTheme();
    const data = [
        { date: "Nov 11", weight: 50, reps: 8 },
        { date: "Nov 12", weight: 55, reps: 6 },
        { date: "Nov 13", weight: 55, reps: 7 },
        { date: "Nov 14", weight: 55, reps: 8 },
        { date: "Nov 15", weight: 60, reps: 6 },
        { date: "Nov 17", weight: 60, reps: 7 },
        { date: "Nov 18", weight: 60, reps: 8 },
        { date: "Nov 19", weight: 60, reps: 8 },
    ];

    return (
        <>
            <Appbar.Header>
                <Appbar.Content
                    title="Exercises"
                    titleStyle={{ fontWeight: "bold" }}
                />
            </Appbar.Header>
            <ScrollView
                style={{
                    padding: 10,
                }}
            >
                <ProgressChart data={data} />
            </ScrollView>
        </>
    );
};
