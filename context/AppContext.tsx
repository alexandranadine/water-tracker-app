import React, {
  createContext,
  useState,
  useContext,
  ReactNode,
  useCallback,
} from "react";

type Unit = "ml" | "oz";

interface AppContextType {
  unit: Unit;
  setUnit: (unit: Unit) => void;
  dailyGoal: number;
  setDailyGoal: (goal: number) => void;
  convertValue: (value: number, fromUnit: Unit, toUnit: Unit) => number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [unit, setUnit] = useState<Unit>("ml");
  const [dailyGoal, setDailyGoal] = useState(2000);

  const convertValue = useCallback(
    (value: number, fromUnit: Unit, toUnit: Unit): number => {
      if (fromUnit === toUnit) return value;
      if (fromUnit === "ml" && toUnit === "oz") {
        return value * 0.033814;
      }
      if (fromUnit === "oz" && toUnit === "ml") {
        return value / 0.033814;
      }
      return value;
    },
    [],
  );

  return (
    <AppContext.Provider
      value={{ unit, setUnit, dailyGoal, setDailyGoal, convertValue }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within AppProvider");
  }
  return context;
};
