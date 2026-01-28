import { NavigationContainer } from "@react-navigation/native";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { Text, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AppProvider } from "./context/AppContext";
import HomeScreen from "./screens/HomeScreen";
import HistoryScreen from "./screens/HistoryScreen";
import SettingsScreen from "./screens/SettingsScreen";

const Tab = createMaterialTopTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <NavigationContainer>
          <Tab.Navigator
            initialRouteName="Home"
            tabBarPosition="bottom"
            screenOptions={{
              tabBarActiveTintColor: "#0288D1",
              tabBarInactiveTintColor: "#90A4AE",
              tabBarStyle: {
                backgroundColor: "#FFFFFF",
                borderTopColor: "#E1F5FE",
                borderTopWidth: 1,
                paddingTop: 8,
                paddingBottom: 4,
              },
              tabBarLabelStyle: {
                fontSize: 12,
                fontWeight: "600",
                textTransform: "none",
              },
              tabBarIndicatorStyle: {
                backgroundColor: "#0288D1",
                height: 3,
                top: 0,
              },
              swipeEnabled: true,
              tabBarShowIcon: true,
            }}
          >
            <Tab.Screen
              name="Home"
              component={HomeScreen}
              options={{
                tabBarLabel: "Today",
                tabBarIcon: ({ color }) => (
                  <Text style={{ fontSize: 20, color }}>💧</Text>
                ),
              }}
            />
            <Tab.Screen
              name="History"
              component={HistoryScreen}
              options={{
                tabBarLabel: "Progress",
                tabBarIcon: ({ color }) => (
                  <Text style={{ fontSize: 20, color }}>📊</Text>
                ),
              }}
            />
            <Tab.Screen
              name="Settings"
              component={SettingsScreen}
              options={{
                tabBarLabel: "Settings",
                tabBarIcon: ({ color }) => (
                  <Text style={{ fontSize: 20, color }}>⚙️</Text>
                ),
              }}
            />
          </Tab.Navigator>
        </NavigationContainer>
      </AppProvider>
    </SafeAreaProvider>
  );
}
