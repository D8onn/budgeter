import styles from "@/src/styles/styles";
import { cats, countries } from "@/src/types/budget";
import Slider from "@react-native-community/slider";
import { router } from "expo-router";
import { useContext, useState } from "react";
import {
	Keyboard,
	Modal,
	Pressable,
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
	const [showRegionPicker, setShowRegionPicker] = useState(false);

	// Tax calculation (simplified - real rates vary)
	const calculateTax = (gross: number, country: countries) => {
		const rates = {
			USA: { federal: 0.22, state: 0.05 },
			Canada: { federal: 0.205, state: 0.095 },
			UK: { federal: 0.2, state: 0 },
		};
		const rate = rates[country] || { federal: 0.25, state: 0.05 };
		const total = rate.federal + (rate.state || 0);
		return gross * (1 - total);
	};

	const regions = {
		USA: [
			"Alabama",
			"Alaska",
			"Arizona",
			"Arkansas",
			"California",
			"Colorado",
			"Connecticut",
			"Delaware",
			"Florida",
			"Georgia",
			"Hawaii",
			"Idaho",
			"Illinois",
			"Indiana",
			"Iowa",
			"Kansas",
			"Kentucky",
			"Louisiana",
			"Maine",
			"Maryland",
			"Massachusetts",
			"Michigan",
			"Minnesota",
			"Mississippi",
			"Missouri",
			"Montana",
			"Nebraska",
			"Nevada",
			"New Hampshire",
			"New Jersey",
			"New Mexico",
			"New York",
			"North Carolina",
			"North Dakota",
			"Ohio",
			"Oklahoma",
			"Oregon",
			"Pennsylvania",
			"Rhode Island",
			"South Carolina",
			"South Dakota",
			"Tennessee",
			"Texas",
			"Utah",
			"Vermont",
			"Virginia",
			"Washington",
			"West Virginia",
			"Wisconsin",
			"Wyoming",
		],
		Canada: [
			"Alberta",
			"British Columbia",
			"Manitoba",
			"New Brunswick",
			"Newfoundland and Labrador",
			"Northwest Territories",
			"Nova Scotia",
			"Nunavut",
			"Ontario",
			"Prince Edward Island",
			"Quebec",
			"Saskatchewan",
			"Yukon",
		],
		UK: ["England", "Scotland", "Wales", "Northern Ireland"],
	};

	const handleUpdatedGross = (text: string) => {
		const afterTax = text ? calculateTax(parseFloat(text), config.country) : 0;

		const monthly = afterTax / 12;
		dispatch({ type: "setMonthly", payload: monthly });
	};

	const handleSliderChange = (category: cats, value: number) => {
		const rounded = Math.round(value);

		// console.log({ type: `set${category}`, payload: rounded });
		dispatch({ type: `set${category}`, payload: rounded });
	};
	console.log(config);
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
							Yearly Gross Income
						</Text>
						<View style={styles.inputWrapper}>
							<Text style={styles.dollarSign}>$</Text>
							<TextInput
								style={styles.input}
								value={config.gross}
								onChangeText={(text) => {
									dispatch({
										type: "setGross",
										payload: text,
									});
									handleUpdatedGross(text);
								}}
								onEndEditing={() => {
									dispatch({
										type: "setGross",
										payload: config.gross,
									});
									handleUpdatedGross(config.gross);
								}}
								placeholder="75000"
								placeholderTextColor="rgba(255,255,255,0.4)"
								keyboardType="numeric"
							/>
						</View>
					</View>

					<View style={styles.inputGroup}>
						<Text style={[styles.label, styles.blueText]}>Country</Text>
						<View style={styles.pickerWrapper}>
							{["USA", "Canada", "UK"].map((country) => (
								<TouchableOpacity
									key={country}
									style={[
										styles.pickerButton,
										config.country === country &&
											styles.pickerButtonActive,
									]}
									onPress={() =>
										dispatch({
											type: "setCountry",
											payload: country as countries,
										})
									}
								>
									<Text style={styles.pickerButtonText}>{country}</Text>
								</TouchableOpacity>
							))}
						</View>
					</View>

					<View style={styles.inputGroup}>
						<Text style={[styles.label, styles.pinkText]}>
							State/Province
						</Text>
						<TouchableOpacity
							style={styles.dropdownButton}
							onPress={() => setShowRegionPicker(true)}
						>
							<Text style={styles.dropdownButtonText}>
								{config.region || "Select region..."}
							</Text>
							<Text style={styles.dropdownArrow}>▼</Text>
						</TouchableOpacity>
					</View>

					{config.gross ? (
						<View style={styles.afterTaxCard}>
							<Text style={styles.afterTaxLabel}>Monthly After Tax</Text>
							<Text style={styles.afterTaxAmount}>
								${parseFloat(config.netMonthly).toFixed(2)}
							</Text>
						</View>
					) : null}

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
								config.gross === "" ||
								config.region === "") &&
								styles.buttonDisabled,
						]}
						onPress={() => router.push("/(tabs)")}
						disabled={
							config.Needs + config.Wants + config.Savings !== 100 ||
							config.gross === "" ||
							config.region === ""
						}
					>
						<Text style={styles.primaryButtonText}>Start Budgeting →</Text>
					</TouchableOpacity>
				</View>

				<Modal
					visible={showRegionPicker}
					transparent={true}
					animationType="slide"
				>
					<Pressable onPress={Keyboard.dismiss} style={styles.modalOverlay}>
						<View style={styles.modalContent}>
							<Text style={styles.modalTitle}>Select Region</Text>

							<ScrollView style={styles.regionList}>
								{regions[config.country].map((region) => (
									<TouchableOpacity
										key={region}
										style={[
											styles.regionOption,
											config.region === region &&
												styles.regionOptionActive,
										]}
										onPress={() => {
											dispatch({
												type: "setRegion",
												payload: region,
											});
											setShowRegionPicker(false);
										}}
									>
										<Text style={styles.regionOptionText}>
											{region}
										</Text>
										{config.region === region && (
											<Text style={styles.checkmark}>✓</Text>
										)}
									</TouchableOpacity>
								))}
							</ScrollView>

							<TouchableOpacity
								style={[styles.modalButton, styles.modalButtonSecondary]}
								onPress={() => setShowRegionPicker(false)}
							>
								<Text style={styles.modalButtonText}>Cancel</Text>
							</TouchableOpacity>
						</View>
					</Pressable>
				</Modal>
			</ScrollView>
		</SafeAreaView>
	);
}

export default SetupScreen;
