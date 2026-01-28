import { View, Text, StyleSheet, ScrollView, Dimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import { useAppContext } from "../context/AppContext";

const { width } = Dimensions.get("window");

interface DayData {
  day: string;
  amount: number; // stored in ml
  goal: number; // stored in ml
}

export default function HistoryScreen() {
  const { unit, convertValue } = useAppContext();

  const [weeklyData] = useState<DayData[]>([
    { day: "Mon", amount: 2100, goal: 2000 },
    { day: "Tue", amount: 1800, goal: 2000 },
    { day: "Wed", amount: 2300, goal: 2000 },
    { day: "Thu", amount: 1900, goal: 2000 },
    { day: "Fri", amount: 2500, goal: 2000 },
    { day: "Sat", amount: 2200, goal: 2000 },
    { day: "Sun", amount: 1700, goal: 2000 },
  ]);

  const [stats] = useState({
    weeklyAverage: 2071,
    bestDay: 2500,
    streak: 12,
    totalThisWeek: 14500,
  });

  // Convert values for display
  const convertForDisplay = (mlValue: number) => {
    return unit === "oz"
      ? Math.round(convertValue(mlValue, "ml", "oz"))
      : mlValue;
  };

  const maxAmount = Math.max(...weeklyData.map((d) => d.amount), 2500);

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>📊 Progress</Text>
          <Text style={styles.subtitle}>Track your hydration journey</Text>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statEmoji}>📈</Text>
            <Text style={styles.statValue}>
              {convertForDisplay(stats.weeklyAverage)}
            </Text>
            <Text style={styles.statLabel}>Weekly Avg</Text>
            <Text style={styles.statUnit}>{unit}/day</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statEmoji}>🏆</Text>
            <Text style={styles.statValue}>
              {convertForDisplay(stats.bestDay)}
            </Text>
            <Text style={styles.statLabel}>Best Day</Text>
            <Text style={styles.statUnit}>{unit}</Text>
          </View>
        </View>

        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statEmoji}>🔥</Text>
            <Text style={styles.statValue}>{stats.streak}</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
            <Text style={styles.statUnit}>days</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statEmoji}>💧</Text>
            <Text style={styles.statValue}>
              {convertForDisplay(stats.totalThisWeek)}
            </Text>
            <Text style={styles.statLabel}>This Week</Text>
            <Text style={styles.statUnit}>{unit}</Text>
          </View>
        </View>

        {/* Weekly Chart */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>This Week</Text>
          <View style={styles.chartCard}>
            <View style={styles.chart}>
              {weeklyData.map((data, index) => {
                const height = (data.amount / maxAmount) * 150;
                const isGoalMet = data.amount >= data.goal;
                const displayAmount = convertForDisplay(data.amount);
                return (
                  <View key={index} style={styles.barContainer}>
                    <View style={styles.barWrapper}>
                      <View
                        style={[
                          styles.bar,
                          { height },
                          isGoalMet ? styles.barSuccess : styles.barDefault,
                        ]}
                      >
                        {isGoalMet && <Text style={styles.checkmark}>✓</Text>}
                      </View>
                      <View style={styles.goalLine} />
                    </View>
                    <Text style={styles.dayLabel}>{data.day}</Text>
                    <Text style={styles.amountLabel}>{displayAmount}</Text>
                  </View>
                );
              })}
            </View>
            <View style={styles.chartLegend}>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, styles.barSuccess]} />
                <Text style={styles.legendText}>Goal Met</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, styles.barDefault]} />
                <Text style={styles.legendText}>Below Goal</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Monthly Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>January Summary</Text>
          <View style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Days Goal Met</Text>
              <Text style={styles.summaryValue}>23 / 27</Text>
            </View>
            <View style={styles.progressBarContainer}>
              <View style={[styles.progressBar, { width: "85%" }]} />
            </View>
            <Text style={styles.progressPercent}>85% Success Rate</Text>

            <View style={styles.divider} />

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Total Intake</Text>
              <Text style={styles.summaryValue}>
                {unit === "oz"
                  ? `${convertForDisplay(56200)} ${unit}`
                  : `${(56200 / 1000).toFixed(1)} L`}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Daily Average</Text>
              <Text style={styles.summaryValue}>
                {convertForDisplay(2081).toLocaleString()} {unit}
              </Text>
            </View>
          </View>
        </View>

        {/* Achievements */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          <View style={styles.achievementsCard}>
            <View style={styles.achievement}>
              <Text style={styles.achievementEmoji}>🌟</Text>
              <View style={styles.achievementInfo}>
                <Text style={styles.achievementTitle}>Week Warrior</Text>
                <Text style={styles.achievementDescription}>
                  Met your goal for 7 days straight
                </Text>
              </View>
            </View>
            <View style={styles.achievement}>
              <Text style={styles.achievementEmoji}>💎</Text>
              <View style={styles.achievementInfo}>
                <Text style={styles.achievementTitle}>Hydration Hero</Text>
                <Text style={styles.achievementDescription}>
                  {unit === "oz"
                    ? `Reached ${convertForDisplay(50000)} ${unit} this month`
                    : "Reached 50 liters this month"}
                </Text>
              </View>
            </View>
            <View style={[styles.achievement, styles.achievementLocked]}>
              <Text style={styles.achievementEmojiLocked}>🔒</Text>
              <View style={styles.achievementInfo}>
                <Text style={styles.achievementTitleLocked}>
                  30 Day Champion
                </Text>
                <Text style={styles.achievementDescription}>
                  Complete 30 days in a row
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8FDFF",
  },
  container: {
    flex: 1,
  },
  header: {
    alignItems: "center",
    paddingTop: 20,
    paddingBottom: 20,
    paddingHorizontal: 25,
  },
  title: {
    fontSize: 32,
    fontWeight: "900",
    color: "#01579B",
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: "#0288D1",
    fontWeight: "500",
  },
  statsGrid: {
    flexDirection: "row",
    paddingHorizontal: 25,
    gap: 15,
    marginBottom: 15,
  },
  statCard: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: 20,
    padding: 15,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  statEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  statValue: {
    fontSize: 28,
    fontWeight: "900",
    color: "#01579B",
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#0288D1",
    marginBottom: 2,
  },
  statUnit: {
    fontSize: 11,
    color: "#90A4AE",
  },
  section: {
    paddingHorizontal: 25,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#01579B",
    marginBottom: 12,
  },
  chartCard: {
    backgroundColor: "white",
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  chart: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    height: 180,
    marginBottom: 15,
  },
  barContainer: {
    alignItems: "center",
    flex: 1,
  },
  barWrapper: {
    width: "100%",
    height: 150,
    justifyContent: "flex-end",
    alignItems: "center",
    position: "relative",
  },
  bar: {
    width: "70%",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    minHeight: 20,
  },
  barDefault: {
    backgroundColor: "#B3E5FC",
  },
  barSuccess: {
    backgroundColor: "#0288D1",
  },
  checkmark: {
    color: "white",
    fontSize: 12,
    fontWeight: "900",
  },
  goalLine: {
    position: "absolute",
    top: 50,
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: "#FF4081",
    opacity: 0.3,
  },
  dayLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: "#01579B",
    marginTop: 5,
  },
  amountLabel: {
    fontSize: 9,
    color: "#90A4AE",
    marginTop: 2,
  },
  chartLegend: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: "#F0F9FF",
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  legendText: {
    fontSize: 12,
    color: "#546E7A",
    fontWeight: "500",
  },
  summaryCard: {
    backgroundColor: "white",
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  summaryLabel: {
    fontSize: 15,
    color: "#546E7A",
    fontWeight: "500",
  },
  summaryValue: {
    fontSize: 17,
    fontWeight: "900",
    color: "#01579B",
  },
  progressBarContainer: {
    height: 10,
    backgroundColor: "#E1F5FE",
    borderRadius: 5,
    overflow: "hidden",
    marginBottom: 8,
  },
  progressBar: {
    height: "100%",
    backgroundColor: "#0288D1",
    borderRadius: 5,
  },
  progressPercent: {
    fontSize: 13,
    color: "#0288D1",
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 15,
  },
  divider: {
    height: 1,
    backgroundColor: "#F0F9FF",
    marginVertical: 15,
  },
  achievementsCard: {
    backgroundColor: "white",
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  achievement: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F9FF",
  },
  achievementLocked: {
    opacity: 0.5,
  },
  achievementEmoji: {
    fontSize: 36,
    marginRight: 15,
  },
  achievementEmojiLocked: {
    fontSize: 36,
    marginRight: 15,
    opacity: 0.3,
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#01579B",
    marginBottom: 3,
  },
  achievementTitleLocked: {
    fontSize: 16,
    fontWeight: "800",
    color: "#90A4AE",
    marginBottom: 3,
  },
  achievementDescription: {
    fontSize: 13,
    color: "#90A4AE",
  },
  bottomPadding: {
    height: 40,
  },
});
