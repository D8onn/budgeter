import React, { useContext } from "react";
import { ScrollView, StatusBar, Text, TouchableOpacity, View } from "react-native";

import styles from "@/src/styles/styles";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { BudgetContext, BudgetDispatchContext } from "../context/budget";
import { cats } from "../types/budget";
const SummaryScreen = () => {
	const config = useContext(BudgetContext);
	const dispatch = useContext(BudgetDispatchContext);
	const router = useRouter();

	const totalSpent =
		config["toDateNeeds"] + config["toDateWants"] + config["toDateSavings"];
	const totalBudget =
		config["monthlyNeeds"] + config["monthlyWants"] + config["monthlySavings"];
	const remaining = totalBudget - totalSpent;

	return (
		<SafeAreaView style={[styles.container, styles.summaryContainer]}>
			<StatusBar barStyle="light-content" />
			<ScrollView
				style={styles.scrollView}
				contentContainerStyle={styles.scrollContent}
			>
				<Text style={styles.summaryTitle}>Monthly Summary</Text>

				<View style={styles.totalCard}>
					<Text style={styles.totalLabel}>Total Budget</Text>
					<Text style={styles.totalAmount}>${totalBudget.toFixed(2)}</Text>

					<View style={styles.totalProgress}>
						<View
							style={[
								styles.totalProgressFill,
								{
									width: `${Math.min(
										(totalSpent / totalBudget) * 100,
										100
									)}%`,
								},
							]}
						/>
					</View>

					<View style={styles.totalFooter}>
						<Text style={styles.totalFooterText}>
							Spent: ${totalSpent.toFixed(2)}
						</Text>
						<Text
							style={[
								styles.totalFooterText,
								remaining >= 0
									? styles.positiveText
									: styles.negativeText,
							]}
						>
							Remaining: ${remaining.toFixed(2)}
						</Text>
					</View>
				</View>

				<View style={styles.summaryList}>
					{["Needs", "Wants", "Savings"].map((cat) => {
						const colors = {
							Needs: {
								bg: "rgba(252, 211, 77, 0.2)",
								border: "rgba(252, 211, 77, 0.5)",
								text: "#fcd34d",
							},
							Wants: {
								bg: "rgba(249, 168, 212, 0.2)",
								border: "rgba(249, 168, 212, 0.5)",
								text: "#f9a8d4",
							},
							Savings: {
								bg: "rgba(147, 197, 253, 0.2)",
								border: "rgba(147, 197, 253, 0.5)",
								text: "#93c5fd",
							},
						};
						const diff =
							config[`monthly${cat as cats}`] -
							config[`toDate${cat as cats}`];
						const percent =
							(config[`toDate${cat as cats}`] /
								config[`monthly${cat as cats}`]) *
							100;

						return (
							<View
								key={cat}
								style={[
									styles.summaryCard,
									{
										backgroundColor: colors[cat as cats].bg,
										borderColor: colors[cat as cats].border,
									},
								]}
							>
								<View style={styles.summaryCardHeader}>
									<View>
										<Text
											style={[
												styles.summaryCardCategory,
												{ color: colors[cat as cats].text },
											]}
										>
											{cat.toUpperCase()}
										</Text>
										<Text style={styles.summaryCardSpent}>
											${config[`toDate${cat as cats}`].toFixed(2)}
										</Text>
									</View>
									<View style={styles.summaryCardRight}>
										<Text style={styles.summaryCardBudget}>
											of $
											{config[`monthly${cat as cats}`].toFixed(2)}
										</Text>
										<Text
											style={[
												styles.summaryCardDiff,
												diff >= 0
													? styles.positiveText
													: styles.negativeText,
											]}
										>
											{diff >= 0 ? "+" : ""}
											{diff.toFixed(2)}
										</Text>
									</View>
								</View>

								<View style={styles.summaryCardProgress}>
									<View
										style={[
											styles.summaryCardProgressFill,
											{
												width: `${Math.min(percent, 100)}%`,
												backgroundColor:
													percent > 100
														? "#ef4444"
														: colors[cat as cats].text,
											},
										]}
									/>
								</View>
							</View>
						);
					})}
				</View>

				<TouchableOpacity
					style={styles.settingsButton}
					onPress={() => {
						dispatch({ type: "setChanging", payload: true });
						router.replace("/setup");
					}}
				>
					<Text style={styles.settingsButtonText}>Adjust Settings</Text>
				</TouchableOpacity>
			</ScrollView>
		</SafeAreaView>
	);
};

export default SummaryScreen;
