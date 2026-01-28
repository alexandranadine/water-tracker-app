import { View, StyleSheet, Text, Animated, Dimensions } from "react-native";
import { useEffect, useRef } from "react";
import Svg, { Circle } from "react-native-svg";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const { width } = Dimensions.get("window");
const CIRCLE_SIZE = width * 0.75;
const STROKE_WIDTH = 30;
const RADIUS = (CIRCLE_SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

interface CircularProgressProps {
  current: number;
  goal: number;
  unit?: string;
}

export default function CircularProgress({
  current,
  goal,
  unit = "ml",
}: CircularProgressProps) {
  const animatedProgress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const progress = Math.min(current / goal, 1);
    Animated.spring(animatedProgress, {
      toValue: progress,
      useNativeDriver: false,
      friction: 8,
      tension: 40,
    }).start();
  }, [current, goal]);

  const strokeDashoffset = animatedProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [CIRCUMFERENCE, 0],
  });

  const strokeColor = animatedProgress.interpolate({
    inputRange: [0, 0.5, 0.9, 1],
    outputRange: ["#4FC3F7", "#0288D1", "#9C27B0", "#FF4081"],
  });

  return (
    <View style={styles.progressSection}>
      <View style={styles.circleContainer}>
        <Svg width={CIRCLE_SIZE} height={CIRCLE_SIZE} style={styles.svg}>
          <Circle
            cx={CIRCLE_SIZE / 2}
            cy={CIRCLE_SIZE / 2}
            r={RADIUS}
            stroke="#B3E5FC"
            strokeWidth={STROKE_WIDTH}
            fill="transparent"
            opacity={0.3}
          />
          <AnimatedCircle
            cx={CIRCLE_SIZE / 2}
            cy={CIRCLE_SIZE / 2}
            r={RADIUS}
            stroke={strokeColor}
            strokeWidth={STROKE_WIDTH}
            fill="transparent"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            transform={`rotate(-90 ${CIRCLE_SIZE / 2} ${CIRCLE_SIZE / 2})`}
          />
        </Svg>
        <View style={styles.textOverlay}>
          <Text style={styles.intakeAmount}>{current}</Text>
          <Text style={styles.mlText}>{unit}</Text>
          <Text style={styles.goalLabel}>
            of {goal}
            {unit}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  progressSection: {
    alignItems: "center",
    marginBottom: 40,
  },
  circleContainer: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 5,
  },
  svg: {
    position: "absolute",
  },
  textOverlay: {
    justifyContent: "center",
    alignItems: "center",
  },
  intakeAmount: {
    fontSize: 72,
    fontWeight: "900",
    color: "#01579B",
    lineHeight: 80,
  },
  mlText: {
    fontSize: 24,
    color: "#0288D1",
    fontWeight: "700",
    marginTop: -5,
  },
  goalLabel: {
    fontSize: 14,
    color: "#90A4AE",
    marginTop: 8,
    fontWeight: "600",
  },
});
