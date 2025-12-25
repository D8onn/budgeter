import * as schema from "@/src/db/schema";
import styles from "@/src/styles/styles";
import { cats } from "@/src/types/budget";
import Slider from "@react-native-community/slider";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/expo-sqlite";
import { Redirect, useRouter } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { useContext, useEffect, useState } from "react";

import { budget } from "@/src/db/schema";
import { getMonthYear } from "@/src/helper/time";
import {
	ScrollView,
	StatusBar,
	Text,
	TextInput,
	TouchableOpacity,
	View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BudgetContext, BudgetDispatchContext } from "../context/budget";

function SetupScreen() {
	const config = useContext(BudgetContext);
	const dispatch = useContext(BudgetDispatchContext);
	const router = useRouter();
	const expoDb = useSQLiteContext();
	const [hasBudget, setHasBudget] = useState(false);
	// making a drizzle instance of db
	const drizzleDB = drizzle(expoDb, { schema });

	useEffect(() => {
		// getConfig(config, drizzleDB);
		const result = drizzleDB
			.select()
			.from(budget)
			.where(eq(budget.monthYear, getMonthYear()))
			.all();
		setHasBudget(result.length > 0);

		console.log("Current monthYear entries:", result);
	}, []);

	if (hasBudget && !config.changing) {
		console.log("redirect to tabs");
		return <Redirect href={"/(tabs)"} />;
	}

	const handleSliderChange = (category: cats, value: number) => {
		const rounded = Math.round(value);

		dispatch({ type: `set${category}`, payload: rounded });
	};

	// console.log(config);
	return (
		<SafeAreaView style={styles.container}>
			<StatusBar barStyle="light-content" />
			<ScrollView
				style={styles.scrollView}
				contentContainerStyle={styles.scrollContent}
				keyboardShouldPersistTaps="handled"
			>
				<View style={styles.header}>
					<Text style={styles.title}>Budget Flow</Text>
					<View style={styles.titleUnderline} />
				</View>

				<View style={styles.card}>
					<View style={styles.inputGroup}>
						<Text style={[styles.label, styles.yellowText]}>
							Monthly Net Income
						</Text>
						<View style={styles.inputWrapper}>
							<Text style={styles.dollarSign}>$</Text>
							<TextInput
								style={styles.input}
								value={config.netMonthly}
								onChangeText={(text) => {
									dispatch({
										type: "setMonthly",
										payload: text,
									});
								}}
								onEndEditing={() => {
									dispatch({
										type: "setMonthly",
										payload: config.netMonthly,
									});
								}}
								placeholder="5000"
								placeholderTextColor="rgba(255,255,255,0.4)"
								keyboardType="numeric"
							/>
						</View>
					</View>

					<View style={styles.allocationSection}>
						<Text style={styles.allocationTitle}>Budget Allocation</Text>

						<View style={styles.sliderGroup}>
							<View style={styles.sliderHeader}>
								<Text style={[styles.sliderLabel, styles.yellowText]}>
									Needs
								</Text>
								<Text style={[styles.sliderValue, styles.yellowText]}>
									{config.Needs}%
								</Text>
							</View>
							<Slider
								style={styles.slider}
								value={config.Needs}
								onValueChange={(val) => handleSliderChange("Needs", val)}
								minimumValue={0}
								maximumValue={100}
								minimumTrackTintColor="#fcd34d"
								maximumTrackTintColor="rgba(255,255,255,0.2)"
								thumbTintColor="#fcd34d"
							/>
						</View>

						<View style={styles.sliderGroup}>
							<View style={styles.sliderHeader}>
								<Text style={[styles.sliderLabel, styles.pinkText]}>
									Wants
								</Text>
								<Text style={[styles.sliderValue, styles.pinkText]}>
									{config.Wants}%
								</Text>
							</View>
							<Slider
								style={styles.slider}
								value={config.Wants}
								onValueChange={(val) => handleSliderChange("Wants", val)}
								minimumValue={0}
								maximumValue={100}
								minimumTrackTintColor="#f9a8d4"
								maximumTrackTintColor="rgba(255,255,255,0.2)"
								thumbTintColor="#f9a8d4"
							/>
						</View>

						<View style={styles.sliderGroup}>
							<View style={styles.sliderHeader}>
								<Text style={[styles.sliderLabel, styles.blueText]}>
									Savings
								</Text>
								<Text style={[styles.sliderValue, styles.blueText]}>
									{config.Savings}%
								</Text>
							</View>
							<Slider
								style={styles.slider}
								value={config.Savings}
								onValueChange={(val) =>
									handleSliderChange("Savings", val)
								}
								minimumValue={0}
								maximumValue={100}
								minimumTrackTintColor="#93c5fd"
								maximumTrackTintColor="rgba(255,255,255,0.2)"
								thumbTintColor="#93c5fd"
							/>
						</View>
						<View style={styles.totalPercentage}>
							<Text style={styles.totalPercentageLabel}>Total</Text>
							<Text
								style={[
									styles.totalPercentageValue,
									config.Needs + config.Wants + config.Savings === 100
										? styles.totalPercentageCorrect
										: styles.totalPercentageIncorrect,
								]}
							>
								{config.Needs + config.Wants + config.Savings}%
							</Text>
						</View>
					</View>

					<TouchableOpacity
						style={[
							styles.primaryButton,
							(config.Needs + config.Wants + config.Savings !== 100 ||
								config.netMonthly === "") &&
								styles.buttonDisabled,
						]}
						onPress={() => {
							dispatch({
								type: "setMonthlyNeeds",
								payload: Math.round(
									(parseFloat(config.netMonthly) * config.Needs) / 100
								),
							});
							dispatch({
								type: "setMonthlyWants",
								payload: Math.round(
									(parseFloat(config.netMonthly) * config.Wants) / 100
								),
							});
							dispatch({
								type: "setMonthlySavings",
								payload: Math.round(
									(parseFloat(config.netMonthly) * config.Savings) / 100
								),
							});

							console.info("Inserting new budget for the month.");
							drizzleDB
								.insert(budget)
								.values({
									monthYear: getMonthYear(),
									amount: parseFloat(config.netMonthly),
									needs: config.Needs,
									wants: config.Wants,
									savings: config.Savings,
								})
								.onConflictDoUpdate({
									target: budget.monthYear,
									set: {
										amount: parseFloat(config.netMonthly),
										needs: config.Needs,
										wants: config.Wants,
										savings: config.Savings,
									},
								})
								.then(() => {
									dispatch({ type: "setChanging", payload: false });
									router.replace("/(tabs)");
								})
								.catch((er) => {
									console.error("error while inserting budget", er);
								});
						}}
						disabled={
							config.Needs + config.Wants + config.Savings !== 100 ||
							config.netMonthly === ""
						}
					>
						<Text style={styles.primaryButtonText}>Start Budgeting →</Text>
					</TouchableOpacity>
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}

export default SetupScreen;
