import { BudgetContext, BudgetDispatchContext } from "@/src/context/budget";
import migrations from "@/src/drizzle/migrations";
import { configReducer } from "@/src/hooks/configReducer";
import { configType } from "@/src/types/budget";
import { DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { drizzle } from "drizzle-orm/expo-sqlite";
import { useMigrations } from "drizzle-orm/expo-sqlite/migrator";
import { Stack } from "expo-router";
import { openDatabaseSync, SQLiteProvider } from "expo-sqlite";
import { StatusBar } from "expo-status-bar";
import { Suspense, useReducer } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import "react-native-reanimated";

export const unstable_settings = {
	anchor: "(tabs)",
};

export const BUDGET_DB_NAME = "budgets.db";

const expoDb = openDatabaseSync(BUDGET_DB_NAME);
const db = drizzle(expoDb);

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
		changing: false,
	} as configType);

	const { success, error } = useMigrations(db, migrations);

	if (error) {
		console.error("Migration error:", error);
		return (
			<View>
				<Text>Migration error: {error.message}</Text>
			</View>
		);
	}

	if (!success) {
		console.info("Migration is in progress...");
		return (
			<View>
				<Text>Migration is in progress...</Text>
			</View>
		);
	}

	return (
		<ThemeProvider value={DefaultTheme}>
			<BudgetContext value={config as configType}>
				<BudgetDispatchContext value={dispatch}>
					<Suspense fallback={<ActivityIndicator size="large" />}>
						<SQLiteProvider
							databaseName={BUDGET_DB_NAME}
							options={{ enableChangeListener: true }}
							useSuspense
						>
							<Stack initialRouteName={"setup"}>
								<Stack.Screen
									name="index"
									options={{ headerShown: false }}
								/>
								<Stack.Screen
									name="(tabs)"
									options={{ headerShown: false }}
								/>
								<Stack.Screen
									name="setup"
									options={{ headerShown: false }}
								/>
							</Stack>
							<StatusBar style="auto" />
						</SQLiteProvider>
					</Suspense>
				</BudgetDispatchContext>
			</BudgetContext>
		</ThemeProvider>
	);
}
