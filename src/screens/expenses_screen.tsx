import styles from "@/src/styles/styles";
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
import { BudgetContext } from "../context/budget";
type countries = "USA" | "Canada" | "UK";
type cats = "Needs" | "Wants" | "Savings";
type Expense = { name: string; amount: string; category: cats };
type configType = {
	gross: string;
	netMonthly: string;
	country: countries;
	region: string;
	Needs: number;
	Wants: number;
	Savings: number;
};

const ExpensesScreen = () => {
	const config = useContext(BudgetContext);
	const [currExpenses, setExpenses] = useState<Expense[]>([]);
	const [newExpense, setNewExpense] = useState<Expense>({
		name: "",
		amount: "",
		category: "Needs",
	});
	const [showAddExpense, setShowAddExpense] = useState(false);

	const spent = currExpenses.reduce(
		(acc, exp) => {
			acc[exp.category] = (acc[exp.category] || 0) + parseFloat(exp.amount);
			return acc;
		},
		{ Needs: 0, Wants: 0, Savings: 0 }
	);

	return (
		<SafeAreaView style={styles.container}>
			<StatusBar barStyle="light-content" />
			<View style={styles.expensesHeader}>
				<Text style={styles.expensesTitle}>Expenses</Text>
			</View>

			<ScrollView
				style={styles.scrollView}
				contentContainerStyle={styles.scrollContent}
			>
				<View style={styles.categoryCards}>
					{["needs", "wants", "savings"].map((cat: string) => {
						const percent = (spent[cat as cats] / config[cat as cats]) * 100;
						const colors = {
							Needs: "#fcd34d",
							Wants: "#f9a8d4",
							Savings: "#93c5fd",
						};

						return (
							<View key={cat} style={styles.categoryCard}>
								<Text style={styles.categoryIcon}>
									{cat === "needs"
										? "🏠"
										: cat === "wants"
										? "🛍️"
										: "🐷"}
								</Text>
								<Text style={styles.categoryName}>
									{cat.toUpperCase()}
								</Text>
								<Text style={styles.categorySpent}>
									${spent[cat as cats]?.toFixed(0)}
								</Text>
								<Text style={styles.categoryBudget}>
									of ${config[cat as cats]?.toFixed(2)}
								</Text>
								<View style={styles.categoryProgress}>
									<View
										style={[
											styles.categoryProgressFill,
											{
												width: `${Math.min(percent, 100)}%`,
												backgroundColor: colors[cat as cats],
											},
										]}
									/>
								</View>
							</View>
						);
					})}
				</View>

				<View style={styles.expensesList}>
					{currExpenses.map((exp, i) => {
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
										backgroundColor: colors[exp.category].bg,
										borderColor: colors[exp.category].border,
									},
								]}
							>
								<View style={styles.expenseInfo}>
									<Text style={styles.expenseIcon}>
										{exp.category === "Needs"
											? "🏠"
											: exp.category === "Wants"
											? "🛍️"
											: "🐷"}
									</Text>
									<View>
										<Text style={styles.expenseName}>{exp.name}</Text>
										<Text style={styles.expenseCategory}>
											{exp.category.toUpperCase()}
										</Text>
									</View>
								</View>
								<Text style={styles.expenseAmount}>${exp.amount}</Text>
							</View>
						);
					})}
				</View>

				<View style={{ height: 100 }} />
			</ScrollView>

			<TouchableOpacity style={styles.fab} onPress={() => setShowAddExpense(true)}>
				<Text style={styles.fabIcon}>+</Text>
			</TouchableOpacity>

			<Modal
				visible={showAddExpense}
				transparent={true}
				animationType="slide"
				presentationStyle="overFullScreen"
			>
				<Pressable onPress={Keyboard.dismiss} style={styles.modalOverlay}>
					<View style={styles.modalContent}>
						<Text style={styles.modalTitle}>Add Expense</Text>

						<TextInput
							style={styles.modalInput}
							placeholder="Expense name"
							placeholderTextColor="rgba(255,255,255,0.4)"
							value={newExpense.name}
							onChangeText={(text) =>
								setNewExpense({ ...newExpense, name: text })
							}
						/>

						<TextInput
							style={styles.modalInput}
							placeholder="Amount"
							placeholderTextColor="rgba(255,255,255,0.4)"
							value={newExpense.amount}
							onChangeText={(text) =>
								setNewExpense({ ...newExpense, amount: text })
							}
							keyboardType="numeric"
						/>

						<View style={styles.categorySelector}>
							{["needs", "wants", "savings"].map((cat) => (
								<TouchableOpacity
									key={cat}
									style={[
										styles.categoryOption,
										newExpense.category === cat &&
											styles.categoryOptionActive,
									]}
									onPress={() =>
										setNewExpense({
											...newExpense,
											category: cat as cats,
										})
									}
								>
									<Text style={styles.categoryOptionText}>{cat}</Text>
								</TouchableOpacity>
							))}
						</View>

						<View style={styles.modalButtons}>
							<TouchableOpacity
								style={[
									styles.modalButton,
									styles.modalButtonPrimary,
									(!newExpense.name || !newExpense.amount) &&
										styles.buttonDisabled,
								]}
								onPress={() => {
									if (newExpense.name && newExpense.amount) {
										setExpenses([...currExpenses, newExpense]);
										setNewExpense({
											name: "",
											amount: "",
											category: "Needs",
										});
										setShowAddExpense(false);
									}
								}}
								disabled={!newExpense.name || !newExpense.amount}
							>
								<Text style={styles.modalButtonText}>Add</Text>
							</TouchableOpacity>
							<TouchableOpacity
								style={[styles.modalButton, styles.modalButtonSecondary]}
								onPress={() => setShowAddExpense(false)}
							>
								<Text style={styles.modalButtonText}>Cancel</Text>
							</TouchableOpacity>
						</View>
					</View>
				</Pressable>
			</Modal>
		</SafeAreaView>
	);
};

export default ExpensesScreen;
