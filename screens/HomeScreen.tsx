import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Keyboard,
  Modal,
  TouchableWithoutFeedback,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import CircularProgress from "../components/CircularProgress";
import { useAppContext } from "../context/AppContext";

export default function HomeScreen() {
  const { unit, dailyGoal, convertValue } = useAppContext();
  const [waterIntake, setWaterIntake] = useState(0); // always stored in ml
  const [customAmount, setCustomAmount] = useState("");
  const [isInputModalVisible, setInputModalVisible] = useState(false);
  const [history, setHistory] = useState<
    Array<{ date: string; amount: number }>
  >([]);

  const addWater = (amount: number) => {
    // Convert to ml if needed before storing
    const mlAmount = unit === "oz" ? convertValue(amount, "oz", "ml") : amount;
    setWaterIntake((prev) => prev + mlAmount);
  };

  const addCustomAmount = () => {
    const amount = parseFloat(customAmount);
    if (amount && amount > 0) {
      addWater(amount);
      setCustomAmount("");
      setInputModalVisible(false);
      Keyboard.dismiss();
    }
  };

  const closeModal = () => {
    setInputModalVisible(false);
    setCustomAmount("");
    Keyboard.dismiss();
  };

  const resetDaily = () => {
    const today = new Date().toLocaleDateString();
    if (waterIntake > 0) {
      setHistory((prev) =>
        [{ date: today, amount: waterIntake }, ...prev].slice(0, 5),
      );
    }
    setWaterIntake(0);
  };

  // Display values in user's preferred unit
  const displayIntake = Math.round(
    unit === "oz" ? convertValue(waterIntake, "ml", "oz") : waterIntake,
  );
  const displayGoal = Math.round(
    unit === "oz" ? convertValue(dailyGoal, "ml", "oz") : dailyGoal,
  );
  const quickAddAmounts = unit === "oz" ? [3, 8, 17] : [100, 250, 500];
  const quickAddEmojis = ["🥤", "🥛", "🍾"];

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <StatusBar style="auto" />

        <View style={styles.header}>
          <Text style={styles.title}>💧 Water Tracker</Text>
          <Text style={styles.subtitle}>Stay Hydrated!</Text>
        </View>

        <CircularProgress
          current={displayIntake}
          goal={displayGoal}
          unit={unit}
        />

        <View style={styles.buttonsContainer}>
          {quickAddAmounts.map((amount, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.button, styles.btnBlue]}
              onPress={() => addWater(amount)}
            >
              <Text style={styles.buttonEmoji}>{quickAddEmojis[index]}</Text>
              <Text style={styles.buttonText}>
                {amount}
                {unit}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.customInputButton}
          onPress={() => setInputModalVisible(true)}
        >
          <Text style={styles.customInputButtonText}>
            Add Custom Amount ({unit})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.resetButton} onPress={resetDaily}>
          <Text style={styles.resetButtonText}>Reset for Tomorrow</Text>
        </TouchableOpacity>

        {history.length > 0 && (
          <View style={styles.historyContainer}>
            <Text style={styles.historyTitle}>Your Progress</Text>
            <View style={styles.historyScrollWrapper}>
              {history.map((entry, index) => {
                const displayAmount = Math.round(
                  unit === "oz"
                    ? convertValue(entry.amount, "ml", "oz")
                    : entry.amount,
                );
                return (
                  <View key={index} style={styles.historyItem}>
                    <Text style={styles.historyDate}>{entry.date}</Text>
                    <Text style={styles.historyAmount}>
                      {displayAmount} {unit}
                    </Text>
                  </View>
                );
              })}
            </View>
          </View>
        )}
      </ScrollView>

      <Modal
        visible={isInputModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={closeModal}
      >
        <TouchableWithoutFeedback onPress={closeModal}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <View style={styles.modalContent}>
                <Text style={styles.modalTitle}>Add Custom Amount</Text>
                <View style={styles.modalInputContainer}>
                  <TextInput
                    style={styles.modalInput}
                    value={customAmount}
                    onChangeText={setCustomAmount}
                    placeholder={`Enter amount in ${unit}`}
                    placeholderTextColor="#90A4AE"
                    keyboardType="numeric"
                    returnKeyType="done"
                    autoFocus={true}
                  />
                </View>
                <View style={styles.modalButtons}>
                  <TouchableOpacity
                    style={styles.modalCancelButton}
                    onPress={closeModal}
                  >
                    <Text style={styles.modalCancelButtonText}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.modalAddButton}
                    onPress={addCustomAmount}
                  >
                    <Text style={styles.modalAddButtonText}>Add</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8FDFF",
  },
  scrollView: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    paddingTop: 20,
    paddingHorizontal: 25,
    paddingBottom: 100,
  },
  header: {
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "900",
    color: "#01579B",
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: "#0288D1",
    fontWeight: "500",
  },
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  button: {
    backgroundColor: "white",
    width: "30%",
    paddingVertical: 15,
    borderRadius: 20,
    alignItems: "center",
    shadowColor: "#01579B",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  btnBlue: {
    backgroundColor: "white",
  },
  buttonEmoji: {
    fontSize: 24,
    marginBottom: 5,
  },
  buttonText: {
    color: "#01579B",
    fontSize: 13,
    fontWeight: "700",
  },
  customInputButton: {
    backgroundColor: "white",
    paddingVertical: 15,
    borderRadius: 20,
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "#01579B",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  customInputButtonText: {
    color: "#0288D1",
    fontSize: 15,
    fontWeight: "700",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalContent: {
    backgroundColor: "white",
    borderRadius: 25,
    padding: 30,
    width: "100%",
    maxWidth: 400,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: "900",
    color: "#01579B",
    marginBottom: 20,
    textAlign: "center",
  },
  modalInputContainer: {
    marginBottom: 25,
  },
  modalInput: {
    backgroundColor: "#F8FDFF",
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderRadius: 15,
    fontSize: 18,
    color: "#01579B",
    fontWeight: "600",
    borderWidth: 2,
    borderColor: "#E1F5FE",
  },
  modalButtons: {
    flexDirection: "row",
    gap: 15,
  },
  modalCancelButton: {
    flex: 1,
    backgroundColor: "#E1F5FE",
    paddingVertical: 15,
    borderRadius: 15,
    alignItems: "center",
  },
  modalCancelButtonText: {
    color: "#0288D1",
    fontSize: 16,
    fontWeight: "700",
  },
  modalAddButton: {
    flex: 1,
    backgroundColor: "#0288D1",
    paddingVertical: 15,
    borderRadius: 15,
    alignItems: "center",
  },
  modalAddButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "700",
  },
  customInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
    gap: 10,
  },
  customInput: {
    flex: 1,
    backgroundColor: "white",
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 20,
    fontSize: 15,
    color: "#01579B",
    fontWeight: "600",
    shadowColor: "#01579B",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  addButton: {
    backgroundColor: "#0288D1",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 20,
    shadowColor: "#0288D1",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 4,
  },
  addButtonText: {
    color: "white",
    fontSize: 15,
    fontWeight: "700",
  },
  resetButton: {
    backgroundColor: "#E1F5FE",
    paddingVertical: 15,
    borderRadius: 20,
    alignItems: "center",
    marginBottom: 30,
  },
  resetButtonText: {
    color: "#0288D1",
    fontSize: 15,
    fontWeight: "700",
  },
  historyContainer: {
    backgroundColor: "white",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 25,
    marginHorizontal: -25,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 5,
    marginTop: 20,
  },
  historyScrollWrapper: {
    maxHeight: 200,
  },
  historyTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: "#01579B",
    marginBottom: 20,
  },
  historyItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F8FB",
  },
  historyDate: {
    fontSize: 15,
    color: "#546E7A",
    fontWeight: "500",
  },
  historyAmount: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0288D1",
  },
});
