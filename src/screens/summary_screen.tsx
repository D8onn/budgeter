import React from "react";
import { ScrollView, StatusBar, Text, TouchableOpacity, View } from "react-native";

import styles from "@/src/styles/styles";
import { SafeAreaView } from "react-native-safe-area-context";
type countries = "USA" | "Canada" | "UK";
type cats = "needs" | "wants" | "savings";
type expense = { name: string; amount: string; category: cats };

const SummaryScreen = () => {
	const totalSpent = Object.values(spent).reduce((a, b) => a + b, 0);
	const totalBudget = Object.values(budget).reduce((a, b) => a + b, 0);
	const remaining = totalBudget - totalSpent;

	return (
		<SafeAreaView style={[styles.container, styles.summaryContainer]}>
			<StatusBar barStyle="light-content" />
			<ScrollView
				style={styles.scrollView}
				contentContainerStyle={styles.scrollContent}
			>
				<TouchableOpacity
					style={styles.backButton}
					onPress={() => setScreen("expenses")}
				>
					<Text style={styles.backButtonText}>← Back</Text>
				</TouchableOpacity>

				<Text style={styles.summaryTitle}>Monthly Summary</Text>

				<View style={styles.totalCard}>
					<Text style={styles.totalLabel}>Total Budget</Text>
					<Text style={styles.totalAmount}>${totalBudget.toFixed(0)}</Text>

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
							Spent: ${totalSpent.toFixed(0)}
						</Text>
						<Text
							style={[
								styles.totalFooterText,
								remaining >= 0
									? styles.positiveText
									: styles.negativeText,
							]}
						>
							Remaining: ${remaining.toFixed(0)}
						</Text>
					</View>
				</View>

				<View style={styles.summaryList}>
					{Object.entries(budget).map(([cat, amount]) => {
						const colors = {
							needs: {
								bg: "rgba(252, 211, 77, 0.2)",
								border: "rgba(252, 211, 77, 0.5)",
								text: "#fcd34d",
							},
							wants: {
								bg: "rgba(249, 168, 212, 0.2)",
								border: "rgba(249, 168, 212, 0.5)",
								text: "#f9a8d4",
							},
							savings: {
								bg: "rgba(147, 197, 253, 0.2)",
								border: "rgba(147, 197, 253, 0.5)",
								text: "#93c5fd",
							},
						};
						const diff = amount - spent[cat as cats];
						const percent = (spent[cat as cats] / amount) * 100;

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
											${spent[cat as cats].toFixed(0)}
										</Text>
									</View>
									<View style={styles.summaryCardRight}>
										<Text style={styles.summaryCardBudget}>
											of ${amount.toFixed(0)}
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
											{diff.toFixed(0)}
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
					onPress={() => setScreen("setup")}
				>
					<Text style={styles.settingsButtonText}>Adjust Settings</Text>
				</TouchableOpacity>
			</ScrollView>
		</SafeAreaView>
	);
};

export default SummaryScreen;
