import { BudgetContext, BudgetDispatchContext } from "@/src/context/budget";
import { configReducer } from "@/src/hooks/configReducer";
import { configType } from "@/src/types/budget";
import { DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useReducer } from "react";
import "react-native-reanimated";

export const unstable_settings = {
	anchor: "(tabs)",
};

export default function RootLayout() {
	const [config, dispatch] = useReducer(configReducer, {
		netMonthly: "",
		expenses: [],
		Needs: 50,
		Wants: 30,
		Savings: 20,
		monthlyNeeds: 0,
		monthlyWants: 0,
		monthlySavings: 0,
		toDateNeeds: 0,
		toDateWants: 0,
		toDateSavings: 0,
	} as configType);
	return (
		<ThemeProvider value={DefaultTheme}>
			<BudgetContext value={config as configType}>
				<BudgetDispatchContext value={dispatch}>
					<Stack initialRouteName="edit">
						<Stack.Screen name="(tabs)" options={{ headerShown: false }} />
						<Stack.Screen name="edit" options={{ headerShown: false }} />
					</Stack>
					<StatusBar style="auto" />
				</BudgetDispatchContext>
			</BudgetContext>
		</ThemeProvider>
	);
}
