import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Switch,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState, useEffect } from "react";
import { useAppContext } from "../context/AppContext";

export default function SettingsScreen() {
  const context = useAppContext();
  const {
    unit,
    setUnit,
    dailyGoal: globalDailyGoal,
    setDailyGoal,
    convertValue,
  } = context;

  const [dailyGoal, setLocalDailyGoal] = useState("2000");
  const [remindersEnabled, setRemindersEnabled] = useState(true);
  const [reminderInterval, setReminderInterval] = useState("60");

  // Sync local state with global state when unit or globalDailyGoal changes
  useEffect(() => {
    const displayGoal =
      unit === "oz"
        ? Math.round(convertValue(globalDailyGoal, "ml", "oz")).toString()
        : globalDailyGoal.toString();
    setLocalDailyGoal(displayGoal);
  }, [unit, globalDailyGoal, convertValue]);

  const handleSaveGoal = () => {
    const goalValue = parseInt(dailyGoal) || 2000;
    // Convert to ml for storage if currently in oz
    const mlValue =
      unit === "oz" ? convertValue(goalValue, "oz", "ml") : goalValue;
    setDailyGoal(mlValue);
    alert(`Daily goal set to ${dailyGoal}${unit}`);
  };

  const toggleUnit = (newUnit: "ml" | "oz") => {
    if (newUnit !== unit) {
      // Convert current displayed goal to new unit
      const currentMl =
        unit === "oz"
          ? convertValue(parseInt(dailyGoal) || 2000, "oz", "ml")
          : parseInt(dailyGoal) || 2000;

      const newDisplayValue =
        newUnit === "oz"
          ? Math.round(convertValue(currentMl, "ml", "oz"))
          : Math.round(currentMl);

      setLocalDailyGoal(newDisplayValue.toString());
      setUnit(newUnit);
      setDailyGoal(currentMl);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>⚙️ Settings</Text>
          <Text style={styles.subtitle}>Customize your water tracking</Text>
        </View>

        {/* Daily Goal Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Daily Goal</Text>
          <View style={styles.card}>
            <Text style={styles.label}>Target Amount</Text>
            <View style={styles.inputRow}>
              <TextInput
                style={styles.input}
                value={dailyGoal}
                onChangeText={setLocalDailyGoal}
                keyboardType="numeric"
                placeholder="2000"
              />
              <Text style={styles.unitLabel}>{unit}</Text>
            </View>
            <TouchableOpacity
              style={styles.saveButton}
              onPress={handleSaveGoal}
            >
              <Text style={styles.saveButtonText}>Save Goal</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Unit Preferences */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Unit Preference</Text>
          <View style={styles.card}>
            <View style={styles.unitToggle}>
              <TouchableOpacity
                style={[
                  styles.unitButton,
                  unit === "ml" && styles.unitButtonActive,
                ]}
                onPress={() => toggleUnit("ml")}
              >
                <Text
                  style={[
                    styles.unitButtonText,
                    unit === "ml" && styles.unitButtonTextActive,
                  ]}
                >
                  Milliliters (ml)
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.unitButton,
                  unit === "oz" && styles.unitButtonActive,
                ]}
                onPress={() => toggleUnit("oz")}
              >
                <Text
                  style={[
                    styles.unitButtonText,
                    unit === "oz" && styles.unitButtonTextActive,
                  ]}
                >
                  Ounces (oz)
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Reminders Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Reminders</Text>
          <View style={styles.card}>
            <View style={styles.settingRow}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingLabel}>Enable Reminders</Text>
                <Text style={styles.settingDescription}>
                  Get notified to drink water
                </Text>
              </View>
              <Switch
                value={remindersEnabled}
                onValueChange={setRemindersEnabled}
                trackColor={{ false: "#E0E0E0", true: "#81C9F5" }}
                thumbColor={remindersEnabled ? "#0288D1" : "#f4f3f4"}
              />
            </View>

            {remindersEnabled && (
              <View style={styles.reminderInterval}>
                <Text style={styles.label}>Reminder Interval (minutes)</Text>
                <View style={styles.inputRow}>
                  <TextInput
                    style={styles.input}
                    value={reminderInterval}
                    onChangeText={setReminderInterval}
                    keyboardType="numeric"
                    placeholder="60"
                  />
                  <Text style={styles.unitLabel}>min</Text>
                </View>
              </View>
            )}
          </View>
        </View>

        {/* Quick Add Buttons Customization */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Add Buttons</Text>
          <View style={styles.card}>
            <Text style={styles.settingDescription}>
              Customize your quick add amounts on the home screen
            </Text>
            <View style={styles.quickAddPreview}>
              <View style={styles.previewButton}>
                <Text style={styles.previewEmoji}>🥤</Text>
                <Text style={styles.previewText}>100{unit}</Text>
              </View>
              <View style={styles.previewButton}>
                <Text style={styles.previewEmoji}>🥛</Text>
                <Text style={styles.previewText}>250{unit}</Text>
              </View>
              <View style={styles.previewButton}>
                <Text style={styles.previewEmoji}>🍾</Text>
                <Text style={styles.previewText}>500{unit}</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.editButton}>
              <Text style={styles.editButtonText}>Customize Amounts</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* About Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <View style={styles.card}>
            <View style={styles.aboutRow}>
              <Text style={styles.aboutLabel}>Version</Text>
              <Text style={styles.aboutValue}>1.0.0</Text>
            </View>
            <View style={styles.aboutRow}>
              <Text style={styles.aboutLabel}>Built with</Text>
              <Text style={styles.aboutValue}>React Native & Expo</Text>
            </View>
          </View>
        </View>

        {/* Danger Zone */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Data Management</Text>
          <View style={styles.card}>
            <TouchableOpacity style={styles.dangerButton}>
              <Text style={styles.dangerButtonText}>Reset All Data</Text>
            </TouchableOpacity>
            <Text style={styles.dangerDescription}>
              This will permanently delete all your water intake history
            </Text>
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
  card: {
    backgroundColor: "white",
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  label: {
    fontSize: 14,
    fontWeight: "700",
    color: "#01579B",
    marginBottom: 8,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  input: {
    flex: 1,
    backgroundColor: "#F0F9FF",
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 18,
    fontWeight: "600",
    color: "#01579B",
    borderWidth: 2,
    borderColor: "#B3E5FC",
  },
  unitLabel: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0288D1",
    marginLeft: 10,
  },
  saveButton: {
    backgroundColor: "#0288D1",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },
  saveButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "700",
  },
  unitToggle: {
    gap: 10,
  },
  unitButton: {
    backgroundColor: "#F0F9FF",
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#B3E5FC",
  },
  unitButtonActive: {
    backgroundColor: "#0288D1",
    borderColor: "#0288D1",
  },
  unitButtonText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0288D1",
  },
  unitButtonTextActive: {
    color: "white",
  },
  settingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  settingInfo: {
    flex: 1,
    marginRight: 15,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: "700",
    color: "#01579B",
    marginBottom: 3,
  },
  settingDescription: {
    fontSize: 13,
    color: "#90A4AE",
    lineHeight: 18,
  },
  reminderInterval: {
    marginTop: 10,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: "#F0F9FF",
  },
  quickAddPreview: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 15,
    marginBottom: 15,
  },
  previewButton: {
    backgroundColor: "#F0F9FF",
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
    width: "30%",
  },
  previewEmoji: {
    fontSize: 24,
    marginBottom: 5,
  },
  previewText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#01579B",
  },
  editButton: {
    backgroundColor: "#E1F5FE",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
  },
  editButtonText: {
    color: "#0288D1",
    fontSize: 14,
    fontWeight: "700",
  },
  aboutRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F9FF",
  },
  aboutLabel: {
    fontSize: 15,
    color: "#546E7A",
    fontWeight: "500",
  },
  aboutValue: {
    fontSize: 15,
    fontWeight: "700",
    color: "#01579B",
  },
  dangerButton: {
    backgroundColor: "#FFEBEE",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#FFCDD2",
    marginBottom: 10,
  },
  dangerButtonText: {
    color: "#D32F2F",
    fontSize: 16,
    fontWeight: "700",
  },
  dangerDescription: {
    fontSize: 12,
    color: "#D32F2F",
    textAlign: "center",
  },
  bottomPadding: {
    height: 40,
  },
});
