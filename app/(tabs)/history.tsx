import * as schema from "@/src/db/schema";
import { getMonthYear } from "@/src/helper/time";
import styles from "@/src/styles/styles";
import { cats } from "@/src/types/budget";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import DateTimePicker from "@react-native-community/datetimepicker";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/expo-sqlite";
import { useSQLiteContext } from "expo-sqlite";
import React, { useEffect, useState } from "react";
import {
	Modal,
	Platform,
	Pressable,
	ScrollView,
	StatusBar,
	Text,
	TouchableOpacity,
	View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

function monthYearToDate(monthYear: string) {
	// expects MM/YYYY
	const [mm, yyyy] = monthYear.split("/");
	return new Date(parseInt(yyyy, 10), parseInt(mm, 10) - 1, 1);
}

function formatMonthYear(date: Date) {
	return date.toLocaleString("en-US", { month: "2-digit", year: "numeric" });
}

export default function History() {
	const expoDb = useSQLiteContext();
	const drizzleDB = drizzle(expoDb, { schema });

	const [selected, setSelected] = useState<Date>(() => monthYearToDate(getMonthYear()));
	const [budgetRow, setBudgetRow] = useState<any | null>(null);
	const [expenses, setExpenses] = useState<any[]>([]);
	const [pickerOpen, setPickerOpen] = useState(false);
	const [selectedCategory, setSelectedCategory] = useState<cats | null>(null);
	const [showDatePicker, setShowDatePicker] = useState(false);

	const monthYear = formatMonthYear(selected);

	useEffect(() => {
		// load budget and expenses for the selected monthYear
		drizzleDB
			.select()
			.from(schema.budget)
			.where(eq(schema.budget.monthYear, monthYear))
			.then((rows: any) => {
				setBudgetRow(rows[0] ?? null);
			})
			.catch((er: any) => console.error(er));

		drizzleDB
			.select()
			.from(schema.expenses)
			.where(eq(schema.expenses.monthYear, monthYear))
			.then((rows: any) => setExpenses(rows ?? []))
			.catch((er: any) => console.error(er));
	}, [monthYear]);

	function openPicker() {
		if (Platform.OS === "ios" || Platform.OS === "android") {
			setShowDatePicker(true);
		} else {
			setPickerOpen(true);
		}
	}

	function onDateChange(event: any, selectedDate?: Date) {
		if (Platform.OS === "android") {
			setShowDatePicker(false);
		}

		if (event.type === "set" && selectedDate) {
			setSelected(new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1));
		}
	}

	function closeDatePicker() {
		setShowDatePicker(false);
	}

	function applyPicker(month: number, year: number) {
		setSelected(new Date(year, month - 1, 1));
		setPickerOpen(false);
	}

	const yearOptions = (() => {
		const y = new Date().getFullYear();
		const arr = [] as number[];
		for (let i = y - 5; i <= y + 1; i++) arr.push(i);
		return arr;
	})();

	const totalExpenses = expenses.reduce((sum, e) => sum + parseFloat(e.amount || 0), 0);
	const budgetAmount = budgetRow?.amount || 0;
	const remaining = budgetAmount - totalExpenses;

	const filteredExpenses = selectedCategory
		? expenses.filter((e) => e.category === selectedCategory)
		: expenses;

	return (
		<SafeAreaView style={[styles.container, styles.summaryContainer]}>
			<StatusBar barStyle="light-content" />
			<ScrollView
				style={styles.scrollView}
				contentContainerStyle={styles.scrollContent}
			>
				<View>
					<TouchableOpacity onPress={openPicker} style={styles.summaryHeader}>
						<Text style={styles.summaryTitle}>{monthYear}</Text>
						<FontAwesome
							style={styles.summaryTitle}
							name="calendar"
							size={24}
							color="white"
						/>
					</TouchableOpacity>
				</View>

				{budgetRow && (
					<View style={styles.totalCard}>
						<Text style={styles.totalLabel}>Total Budget</Text>
						<Text style={styles.totalAmount}>${budgetAmount.toFixed(2)}</Text>

						<View style={styles.totalProgress}>
							<View
								style={[
									styles.totalProgressFill,
									{
										width: `${Math.min(
											(totalExpenses / budgetAmount) * 100,
											100
										)}%`,
									},
								]}
							/>
						</View>

						<View style={styles.totalFooter}>
							<Text style={styles.totalFooterText}>
								Spent: ${totalExpenses.toFixed(2)}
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
				)}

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

						const categoryExpenses = expenses
							.filter((e) => e.category === cat)
							.reduce((sum, e) => sum + parseFloat(e.amount || 0), 0);

						const categoryBudget = budgetRow?.[cat.toLowerCase()] || 0;
						const diff =
							budgetAmount * (categoryBudget / 100) - categoryExpenses;
						const percent =
							categoryExpenses / (budgetAmount * (categoryBudget / 100)) > 0
								? (categoryExpenses /
										(budgetAmount * (categoryBudget / 100))) *
								  100
								: 0;

						if (!budgetRow) return null;

						return (
							<View
								key={cat}
								style={[
									styles.summaryCard,
									{
										backgroundColor:
											colors[cat as "Needs" | "Wants" | "Savings"]
												.bg,
										borderColor:
											colors[cat as "Needs" | "Wants" | "Savings"]
												.border,
									},
								]}
							>
								<View style={styles.summaryCardHeader}>
									<View>
										<Text
											style={[
												styles.summaryCardCategory,
												{
													color: colors[
														cat as
															| "Needs"
															| "Wants"
															| "Savings"
													].text,
												},
											]}
										>
											{cat.toUpperCase()}
										</Text>
										<Text style={styles.summaryCardSpent}>
											${categoryExpenses.toFixed(2)}
										</Text>
									</View>
									<View style={styles.summaryCardRight}>
										<Text style={styles.summaryCardBudget}>
											of $
											{(
												(budgetAmount * categoryBudget) /
												100
											).toFixed(2)}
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
														: colors[
																cat as
																	| "Needs"
																	| "Wants"
																	| "Savings"
														  ].text,
											},
										]}
									/>
								</View>
							</View>
						);
					})}
				</View>

				{!budgetRow && (
					<Text
						style={{
							color: "rgba(255,255,255,0.7)",
							textAlign: "center",
							marginTop: 20,
						}}
					>
						No budget set for this month
					</Text>
				)}

				<View style={{ marginTop: 24 }}>
					<Text
						style={[
							styles.summaryCardCategory,
							{ marginBottom: 12, color: "#ffffff" },
						]}
					>
						Expenses
					</Text>

					<View style={styles.categoryCards}>
						{["Needs", "Wants", "Savings"].map((cat: string) => {
							const colors = {
								Needs: "#fcd34d",
								Wants: "#f9a8d4",
								Savings: "#93c5fd",
							};

							const categoryExpenses = expenses
								.filter((e) => e.category === cat)
								.reduce((sum, e) => sum + parseFloat(e.amount || 0), 0);

							const categoryBudget = budgetRow?.[cat.toLowerCase()] || 0;
							const categoryBudgetAmount =
								(budgetAmount * categoryBudget) / 100;

							return (
								<Pressable
									key={cat}
									style={[
										styles.categoryCard,
										selectedCategory === (cat as cats | null) &&
											styles.selectedCategoryCard,
									]}
									onPress={() => {
										if (selectedCategory === cat) {
											setSelectedCategory(null);
										} else {
											setSelectedCategory(cat as cats | null);
										}
									}}
								>
									<Text style={styles.categoryIcon}>
										{cat === "Needs"
											? "🏠"
											: cat === "Wants"
											? "🛍️"
											: "🏦"}
									</Text>
									<Text style={styles.categoryName}>
										{cat.toUpperCase()}
									</Text>
									<Text style={styles.categorySpent}>
										${categoryExpenses.toFixed(2)}
									</Text>
									<Text style={styles.categoryBudget}>
										of ${categoryBudgetAmount.toFixed(2)}
									</Text>
									<View style={styles.categoryProgress}>
										<View
											style={[
												styles.categoryProgressFill,
												{
													width: `${Math.min(
														(categoryExpenses /
															categoryBudgetAmount) *
															100,
														100
													)}%`,
													backgroundColor: colors[cat as cats],
												},
											]}
										/>
									</View>
								</Pressable>
							);
						})}
					</View>

					{filteredExpenses.length === 0 && (
						<Text
							style={{
								color: "rgba(255,255,255,0.7)",
								textAlign: "center",
								marginTop: 12,
							}}
						>
							{selectedCategory
								? `No ${selectedCategory} expenses for this month`
								: "No expenses for this month"}
						</Text>
					)}

					<View style={styles.expensesList}>
						{filteredExpenses.map((exp, i) => {
							const colors = {
								Needs: {
									bg: "rgba(252, 211, 77, 0.1)",
									border: "rgba(252, 211, 77, 0.5)",
								},
								Wants: {
									bg: "rgba(249, 168, 212, 0.1)",
									border: "rgba(249, 168, 212, 0.5)",
								},
								Savings: {
									bg: "rgba(147, 197, 253, 0.1)",
									border: "rgba(147, 197, 253, 0.5)",
								},
							};

							return (
								<View
									key={i}
									style={[
										styles.expenseItem,
										{
											backgroundColor:
												colors[exp.category as cats].bg,
											borderColor:
												colors[exp.category as cats].border,
										},
									]}
								>
									<View style={styles.expenseInfo}>
										<Text style={styles.expenseIcon}>
											{exp.category === "Needs"
												? "🏠"
												: exp.category === "Wants"
												? "🛍️"
												: "🏦"}
										</Text>
										<View>
											<Text style={styles.expenseName}>
												{exp.name}
											</Text>
											<Text style={styles.expenseCategory}>
												{exp.category.toUpperCase()}
											</Text>
											<Text style={styles.expenseCategory}>
												{exp.date}
											</Text>
										</View>
									</View>
									<Text style={styles.expenseAmount}>
										${parseFloat(exp.amount).toFixed(2)}
									</Text>
								</View>
							);
						})}
					</View>
				</View>
			</ScrollView>

			{showDatePicker && (
				<>
					{Platform.OS === "ios" && (
						<Modal
							visible={showDatePicker}
							transparent
							animationType="slide"
							presentationStyle="overFullScreen"
						>
							<Pressable
								style={styles.modalOverlay}
								onPress={closeDatePicker}
							>
								<DateTimePicker
									value={selected}
									mode="date"
									display="spinner"
									onChange={onDateChange}
									style={{
										backgroundColor: "#1a1a2e",
										marginInline: "auto",
										borderRadius: 10,
									}}
								/>
							</Pressable>
						</Modal>
					)}
					{Platform.OS === "android" && (
						<Modal
							visible={showDatePicker}
							transparent
							animationType="slide"
							presentationStyle="overFullScreen"
						>
							<Pressable
								style={styles.modalOverlay}
								onPress={closeDatePicker}
							>
								<DateTimePicker
									value={selected}
									mode="date"
									display="default"
									onChange={onDateChange}
									style={{
										backgroundColor: "#1a1a2e",
										marginInline: "auto",
										borderRadius: 10,
									}}
								/>
							</Pressable>
						</Modal>
					)}
				</>
			)}

			<Modal
				visible={pickerOpen}
				transparent
				animationType="slide"
				presentationStyle="overFullScreen"
			>
				<Pressable
					style={styles.modalOverlay}
					onPress={() => setPickerOpen(false)}
				>
					<View style={styles.modalContent}>
						<Text style={styles.modalTitle}>Choose Month & Year</Text>

						<View style={{ marginVertical: 8 }}>
							<Text
								style={[
									styles.categoryBudget,
									{ textAlign: "center", marginBottom: 8 },
								]}
							>
								Month
							</Text>
							<View
								style={{
									flexDirection: "row",
									flexWrap: "wrap",
									justifyContent: "center",
								}}
							>
								{Array.from({ length: 12 }).map((_, idx) => {
									const m = idx + 1;
									const monthName = new Date(
										2020,
										idx,
										1
									).toLocaleString("en-US", { month: "short" });
									const isActive = m === selected.getMonth() + 1;
									return (
										<TouchableOpacity
											key={m}
											onPress={() =>
												applyPicker(m, selected.getFullYear())
											}
											style={[
												styles.categoryOption,
												{ margin: 6, minWidth: 64 },
												isActive && styles.categoryOptionActive,
											]}
										>
											<Text style={styles.categoryOptionText}>
												{monthName}
											</Text>
										</TouchableOpacity>
									);
								})}
							</View>
						</View>

						<View style={{ marginVertical: 8 }}>
							<Text
								style={[
									styles.categoryBudget,
									{ textAlign: "center", marginBottom: 8 },
								]}
							>
								Year
							</Text>
							<View
								style={{
									flexDirection: "row",
									flexWrap: "wrap",
									justifyContent: "center",
								}}
							>
								{yearOptions.map((y) => (
									<TouchableOpacity
										key={y}
										onPress={() =>
											applyPicker(selected.getMonth() + 1, y)
										}
										style={[
											styles.categoryOption,
											{ margin: 6, minWidth: 88 },
											y === selected.getFullYear() &&
												styles.categoryOptionActive,
										]}
									>
										<Text style={styles.categoryOptionText}>{y}</Text>
									</TouchableOpacity>
								))}
							</View>
						</View>

						<View style={{ height: 8 }} />
						<TouchableOpacity
							style={[styles.modalButton, styles.modalButtonSecondary]}
							onPress={() => setPickerOpen(false)}
						>
							<Text style={styles.modalButtonText}>Close</Text>
						</TouchableOpacity>
					</View>
				</Pressable>
			</Modal>
		</SafeAreaView>
	);
}
