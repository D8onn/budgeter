import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#1e1b4b",
	},
	summaryContainer: {
		backgroundColor: "#831843",
	},
	scrollView: {
		flex: 1,
	},
	scrollContent: {
		padding: 24,
	},
	header: {
		marginBottom: 48,
		marginTop: 32,
	},
	title: {
		fontSize: 48,
		fontWeight: "900",
		color: "#fcd34d",
		marginBottom: 8,
	},
	titleUnderline: {
		height: 8,
		width: 128,
		backgroundColor: "#fcd34d",
		borderRadius: 4,
	},
	card: {
		backgroundColor: "rgba(255, 255, 255, 0.1)",
		borderRadius: 24,
		padding: 32,
		borderWidth: 1,
		borderColor: "rgba(255, 255, 255, 0.2)",
	},
	inputGroup: {
		marginBottom: 24,
	},
	label: {
		fontSize: 14,
		fontWeight: "700",
		marginBottom: 8,
	},
	yellowText: {
		color: "#fcd34d",
	},
	blueText: {
		color: "#93c5fd",
	},
	pinkText: {
		color: "#f9a8d4",
	},
	inputWrapper: {
		flexDirection: "row",
		alignItems: "center",
		backgroundColor: "rgba(255, 255, 255, 0.05)",
		borderRadius: 16,
		borderWidth: 2,
		borderColor: "rgba(255, 255, 255, 0.2)",
		paddingHorizontal: 16,
	},
	dollarSign: {
		fontSize: 18,
		fontWeight: "700",
		color: "#fcd34d",
		marginRight: 8,
	},
	input: {
		flex: 1,
		color: "#ffffff",
		fontSize: 18,
		fontWeight: "700",
		paddingVertical: 16,
	},
	pickerWrapper: {
		flexDirection: "row",
		gap: 8,
	},
	pickerButton: {
		flex: 1,
		backgroundColor: "rgba(255, 255, 255, 0.05)",
		borderRadius: 16,
		borderWidth: 2,
		borderColor: "rgba(255, 255, 255, 0.2)",
		paddingVertical: 16,
		alignItems: "center",
	},
	pickerButtonActive: {
		borderColor: "#93c5fd",
		backgroundColor: "rgba(147, 197, 253, 0.2)",
	},
	pickerButtonText: {
		color: "#ffffff",
		fontSize: 18,
		fontWeight: "700",
	},
	dropdownButton: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		backgroundColor: "rgba(255, 255, 255, 0.05)",
		borderRadius: 16,
		borderWidth: 2,
		borderColor: "rgba(255, 255, 255, 0.2)",
		paddingHorizontal: 16,
		paddingVertical: 16,
	},
	dropdownButtonText: {
		color: "#ffffff",
		fontSize: 18,
		fontWeight: "700",
	},
	dropdownArrow: {
		color: "#f9a8d4",
		fontSize: 14,
	},
	regionList: {
		maxHeight: 400,
		marginBottom: 24,
	},
	regionOption: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		backgroundColor: "rgba(255, 255, 255, 0.05)",
		paddingVertical: 16,
		paddingHorizontal: 20,
		borderRadius: 12,
		marginBottom: 8,
		borderWidth: 2,
		borderColor: "rgba(255, 255, 255, 0.1)",
	},
	regionOptionActive: {
		borderColor: "#f9a8d4",
		backgroundColor: "rgba(249, 168, 212, 0.2)",
	},
	regionOptionText: {
		color: "#ffffff",
		fontSize: 16,
		fontWeight: "700",
	},
	checkmark: {
		color: "#f9a8d4",
		fontSize: 18,
		fontWeight: "900",
	},
	afterTaxCard: {
		marginTop: 32,
		padding: 24,
		backgroundColor: "rgba(34, 197, 94, 0.2)",
		borderRadius: 16,
		borderWidth: 2,
		borderColor: "rgba(34, 197, 94, 0.5)",
	},
	afterTaxLabel: {
		fontSize: 14,
		color: "#86efac",
		marginBottom: 4,
	},
	afterTaxAmount: {
		fontSize: 40,
		fontWeight: "900",
		color: "#86efac",
	},
	allocationSection: {
		marginTop: 32,
	},
	allocationTitle: {
		fontSize: 18,
		fontWeight: "700",
		color: "#ffffff",
		marginBottom: 16,
	},
	totalPercentage: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		backgroundColor: "rgba(255, 255, 255, 0.05)",
		paddingVertical: 16,
		paddingHorizontal: 20,
		borderRadius: 16,
		borderWidth: 2,
		borderColor: "rgba(255, 255, 255, 0.2)",
		marginBottom: 24,
	},
	totalPercentageLabel: {
		fontSize: 18,
		fontWeight: "700",
		color: "#ffffff",
	},
	totalPercentageValue: {
		fontSize: 28,
		fontWeight: "900",
	},
	totalPercentageCorrect: {
		color: "#86efac",
	},
	totalPercentageIncorrect: {
		color: "#f87171",
	},
	sliderGroup: {
		marginBottom: 16,
	},
	sliderHeader: {
		flexDirection: "row",
		justifyContent: "space-between",
		marginBottom: 8,
	},
	sliderLabel: {
		fontSize: 14,
		fontWeight: "700",
	},
	sliderValue: {
		fontSize: 14,
		fontWeight: "700",
	},
	slider: {
		width: "100%",
		height: 40,
	},
	primaryButton: {
		marginTop: 32,
		paddingVertical: 20,
		backgroundColor: "#fcd34d",
		borderRadius: 16,
		alignItems: "center",
	},
	primaryButtonText: {
		fontSize: 20,
		fontWeight: "900",
		color: "#ffffff",
	},
	buttonDisabled: {
		opacity: 0.5,
	},
	expensesHeader: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		padding: 24,
		paddingTop: 16,
	},
	expensesTitle: {
		fontSize: 32,
		fontWeight: "900",
		color: "#fcd34d",
	},
	summaryButton: {
		backgroundColor: "rgba(255, 255, 255, 0.1)",
		paddingHorizontal: 24,
		paddingVertical: 12,
		borderRadius: 20,
	},
	summaryButtonText: {
		color: "#ffffff",
		fontWeight: "700",
	},
	categoryCards: {
		flexDirection: "row",
		gap: 16,
		marginBottom: 32,
	},
	categoryCard: {
		flex: 1,
		backgroundColor: "rgba(255, 255, 255, 0.1)",
		padding: 16,
		borderRadius: 16,
		borderWidth: 1,
		borderColor: "rgba(255, 255, 255, 0.2)",
	},
	selectedCategoryCard: {
		flex: 1,
		backgroundColor: "rgba(255, 255, 255, 0.1)",
		padding: 16,
		borderRadius: 16,
		borderWidth: 2,
		borderColor: "rgba(193, 44, 44, 0.5)",
	},
	categoryIcon: {
		fontSize: 24,
		marginBottom: 8,
	},
	categoryName: {
		fontSize: 10,
		fontWeight: "700",
		color: "rgba(255, 255, 255, 0.7)",
		marginBottom: 4,
	},
	categorySpent: {
		fontSize: 14,
		fontWeight: "900",
		color: "#ffffff",
	},
	categoryBudget: {
		fontSize: 10,
		color: "rgba(255, 255, 255, 0.6)",
		marginBottom: 8,
	},
	categoryProgress: {
		height: 8,
		backgroundColor: "rgba(255, 255, 255, 0.2)",
		borderRadius: 4,
		overflow: "hidden",
	},
	categoryProgressFill: {
		height: "100%",
	},
	expensesList: {
		gap: 12,
	},
	expenseItem: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		padding: 16,
		borderRadius: 16,
		borderWidth: 2,
		marginBottom: 12,
	},
	expenseInfo: {
		flexDirection: "row",
		alignItems: "center",
		gap: 12,
	},
	expenseIcon: {
		fontSize: 20,
	},
	expenseName: {
		fontSize: 16,
		fontWeight: "700",
		color: "#ffffff",
	},
	expenseCategory: {
		fontSize: 12,
		color: "rgba(255, 255, 255, 0.6)",
	},
	expenseAmount: {
		fontSize: 20,
		fontWeight: "900",
		color: "#ffffff",
	},
	fab: {
		position: "absolute",
		bottom: 32,
		right: 32,
		width: 64,
		height: 64,
		backgroundColor: "#fcd34d",
		borderRadius: 32,
		alignItems: "center",
		justifyContent: "center",
		shadowColor: "#000",
		shadowOffset: { width: 0, height: 4 },
		shadowOpacity: 0.3,
		shadowRadius: 8,
		elevation: 8,
	},
	fabIcon: {
		fontSize: 32,
		fontWeight: "700",
		color: "#ffffff",
	},
	modalOverlay: {
		flex: 1,
		backgroundColor: "rgba(0, 0, 0, 0.8)",
		justifyContent: "center",
		padding: 24,
	},
	modalContent: {
		backgroundColor: "#3730a3",
		borderRadius: 24,
		padding: 32,
		borderWidth: 2,
		borderColor: "rgba(255, 255, 255, 0.2)",
	},
	modalTitle: {
		fontSize: 24,
		fontWeight: "900",
		color: "#ffffff",
		marginBottom: 24,
	},
	modalInput: {
		backgroundColor: "rgba(255, 255, 255, 0.1)",
		borderRadius: 16,
		borderWidth: 2,
		borderColor: "rgba(255, 255, 255, 0.2)",
		paddingHorizontal: 16,
		paddingVertical: 16,
		color: "#ffffff",
		fontSize: 16,
		fontWeight: "700",
		marginBottom: 16,
	},
	categorySelector: {
		flexDirection: "row",
		gap: 8,
		marginBottom: 24,
	},
	categoryOption: {
		flex: 1,
		backgroundColor: "rgba(255, 255, 255, 0.1)",
		paddingVertical: 16,
		borderRadius: 16,
		borderWidth: 2,
		borderColor: "rgba(255, 255, 255, 0.2)",
		alignItems: "center",
	},
	categoryOptionActive: {
		borderColor: "#fcd34d",
		backgroundColor: "rgba(252, 211, 77, 0.2)",
	},
	categoryOptionText: {
		color: "#ffffff",
		fontWeight: "700",
	},
	modalButtons: {
		flexDirection: "row",
		gap: 12,
	},
	modalButton: {
		flex: 1,
		paddingVertical: 16,
		borderRadius: 16,
		alignItems: "center",
	},
	modalButtonPrimary: {
		backgroundColor: "#fcd34d",
	},
	modalButtonSecondary: {
		backgroundColor: "rgba(255, 255, 255, 0.1)",
	},
	modalButtonText: {
		fontSize: 16,
		fontWeight: "900",
		color: "#ffffff",
	},
	backButton: {
		marginBottom: 32,
	},
	backButtonText: {
		fontSize: 16,
		fontWeight: "700",
		color: "rgba(255, 255, 255, 0.8)",
	},
	summaryTitle: {
		fontSize: 40,
		fontWeight: "900",
		color: "#fcd34d",
		marginBottom: 32,
	},
	totalCard: {
		backgroundColor: "rgba(255, 255, 255, 0.1)",
		padding: 32,
		borderRadius: 24,
		borderWidth: 1,
		borderColor: "rgba(255, 255, 255, 0.2)",
		marginBottom: 24,
	},
	totalLabel: {
		fontSize: 14,
		color: "rgba(255, 255, 255, 0.6)",
		marginBottom: 8,
	},
	totalAmount: {
		fontSize: 48,
		fontWeight: "900",
		color: "#ffffff",
		marginBottom: 16,
	},
	totalProgress: {
		height: 16,
		backgroundColor: "rgba(255, 255, 255, 0.2)",
		borderRadius: 8,
		overflow: "hidden",
		marginBottom: 16,
	},
	totalProgressFill: {
		height: "100%",
		backgroundColor: "#22c55e",
	},
	totalFooter: {
		flexDirection: "row",
		justifyContent: "space-between",
	},
	totalFooterText: {
		fontSize: 14,
		color: "rgba(255, 255, 255, 0.6)",
	},
	positiveText: {
		color: "#86efac",
	},
	negativeText: {
		color: "#f87171",
	},
	summaryList: {
		gap: 16,
	},
	summaryCard: {
		padding: 24,
		borderRadius: 16,
		borderWidth: 2,
		marginBottom: 16,
	},
	summaryCardHeader: {
		flexDirection: "row",
		justifyContent: "space-between",
		marginBottom: 12,
	},
	summaryCardCategory: {
		fontSize: 14,
		fontWeight: "700",
		marginBottom: 4,
	},
	summaryCardSpent: {
		fontSize: 24,
		fontWeight: "900",
		color: "#ffffff",
	},
	summaryCardRight: {
		alignItems: "flex-end",
	},
	summaryCardBudget: {
		fontSize: 14,
		color: "rgba(255, 255, 255, 0.6)",
	},
	summaryCardDiff: {
		fontSize: 18,
		fontWeight: "700",
	},
	summaryCardProgress: {
		height: 12,
		backgroundColor: "rgba(255, 255, 255, 0.2)",
		borderRadius: 6,
		overflow: "hidden",
	},
	summaryCardProgressFill: {
		height: "100%",
	},
	settingsButton: {
		marginTop: 32,
		paddingVertical: 20,
		backgroundColor: "rgba(255, 255, 255, 0.1)",
		borderRadius: 16,
		alignItems: "center",
	},
	settingsButtonText: {
		fontSize: 16,
		fontWeight: "700",
		color: "#ffffff",
	},
	summaryTabBar: {
		backgroundColor: "#831843",
		borderTopColor: "#831843",
	},
	expenseTabBar: {
		backgroundColor: "#1e1b4b",
		borderTopColor: "#1e1b4b",
	},
});

export default styles;
