import { BudgetContext, BudgetDispatchContext } from "@/src/context/budget";
import { configReducer } from "@/src/hooks/configReducer";
import ExpensesScreen from "@/src/screens/expenses_screen";
import { cats, configType, countries } from "@/src/types/budget";
import React, { useReducer } from "react";

type expense = { name: string; amount: string; category: cats };

export default function ExpensesApp() {
	const [config, dispatch] = useReducer(configReducer, {
		gross: "",
		netMonthly: "",
		country: "USA" as countries,
		region: "",
		Needs: 50,
		Wants: 30,
		Savings: 20,
	});

	// const [grossInput, setGrossInput] = useState("");
	// const [showRegionPicker, setShowRegionPicker] = useState(false);
	// const [expenses, setExpenses] = useState<expense[]>([]);
	// const [showAddExpense, setShowAddExpense] = useState(false);
	// const [newExpense, setNewExpense] = useState<expense>({
	// 	name: "",
	// 	amount: "",
	// 	category: "needs",
	// });

	// const afterTax = config.gross
	// 	? calculateTax(parseFloat(config.gross), config.country)
	// 	: 0;
	// const monthly = afterTax / 12;

	// const budget = {
	// 	needs: monthly * (config.needs / 100),
	// 	wants: monthly * (config.wants / 100),
	// 	savings: monthly * (config.savings / 100),
	// };

	// const spent = expenses.reduce(
	// 	(acc, exp) => {
	// 		acc[exp.category] = (acc[exp.category] || 0) + parseFloat(exp.amount);
	// 		return acc;
	// 	},
	// 	{ needs: 0, wants: 0, savings: 0 }
	// );

	// const handleSliderChange = (category: cats, value: number) => {
	// 	const rounded = Math.round(value);
	// 	const other1 =
	// 		category === "needs" ? "wants" : category === "wants" ? "savings" : "needs";
	// 	const other2 =
	// 		category === "needs" ? "savings" : category === "wants" ? "needs" : "wants";

	// 	const remaining = 100 - rounded;
	// 	const ratio = config[other1] / (config[other1] + config[other2]);

	// 	setConfig({
	// 		...config,
	// 		[category]: rounded,
	// 		[other1]: Math.round(remaining * ratio),
	// 		[other2]: Math.round(remaining * (1 - ratio)),
	// 	});
	// };

	return (
		<BudgetContext value={config as configType}>
			<BudgetDispatchContext value={dispatch}>
				<ExpensesScreen />
			</BudgetDispatchContext>
		</BudgetContext>
	);
}
