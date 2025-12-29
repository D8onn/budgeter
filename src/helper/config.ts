import * as schema from "@/src/db/schema";
import { budget } from "@/src/db/schema";
import { eq } from "drizzle-orm";
import { ExpoSQLiteDatabase } from "drizzle-orm/expo-sqlite";
import { SQLiteDatabase } from "expo-sqlite";
import { configType, Expense } from "../types/budget";
import { getMonthYear } from "./time";

function getConfig(
	config: configType,
	db: ExpoSQLiteDatabase<typeof schema> & {
		$client: SQLiteDatabase;
	}
	// dispatch: ({ type, payload }: { type: string; payload: any }) => void
) {
	const monthBudget = db
		.select()
		.from(budget)
		.where(eq(budget.monthYear, getMonthYear()))
		.all()[0];

	const monthExpenses = db
		.select()
		.from(schema.expenses)
		.where(eq(schema.expenses.monthYear, getMonthYear()))
		.all();

	config.Needs = monthBudget.needs;
	// dispatch({ type: "setNeeds", payload: monthBudget.needs });

	config.Savings = monthBudget.savings;
	// dispatch({ type: "setSavings", payload: monthBudget.savings });

	config.Wants = monthBudget.wants;
	// dispatch({ type: "setWants", payload: monthBudget.wants });

	config.changing = config.changing;
	// dispatch({ type: "setChanging", payload: config.changing });

	config.expenses = monthExpenses as Expense[];
	// dispatch({ type: "setExpenses", payload: monthExpenses as Expense[] });

	config.monthlyNeeds = monthBudget.amount * (monthBudget.needs / 100);
	// dispatch({
	// 	type: "setMonthlyNeeds",
	// 	payload: monthBudget.amount * (monthBudget.needs / 100),
	// });

	config.monthlyWants = monthBudget.amount * (monthBudget.wants / 100);
	// dispatch({
	// 	type: "setMonthlyWants",
	// 	payload: monthBudget.amount * (monthBudget.wants / 100),
	// });
	config.monthlySavings = monthBudget.amount * (monthBudget.savings / 100);
	// dispatch({
	// 	type: "setMonthlySavings",
	// 	payload: monthBudget.amount * (monthBudget.savings / 100),
	// });
	config.netMonthly = monthBudget.amount.toFixed(2);
	// dispatch({
	// 	type: "setMonthly",
	// 	payload: monthBudget.amount,
	// });

	config.toDateNeeds = monthExpenses.reduce((prev, curr) => {
		if (curr.category == "Needs") {
			return prev + curr.amount;
		}
		return prev;
	}, 0);
	// dispatch({
	// 	type: "setToDateNeeds",
	// 	payload: monthExpenses.reduce((prev, curr) => {
	// 		if (curr.category == "Needs") {
	// 			return prev + curr.amount;
	// 		}
	// 		return prev;
	// 	}, 0),
	// });

	config.toDateWants = monthExpenses.reduce((prev, curr) => {
		if (curr.category == "Wants") {
			return prev + curr.amount;
		}
		return prev;
	}, 0);
	// dispatch({
	// 	type: "setToDateWants",
	// 	payload: monthExpenses.reduce((prev, curr) => {
	// 		if (curr.category == "Wants") {
	// 			return prev + curr.amount;
	// 		}
	// 		return prev;
	// 	}, 0),
	// });
	config.toDateSavings = monthExpenses.reduce((prev, curr) => {
		if (curr.category == "Savings") {
			return prev + curr.amount;
		}
		return prev;
	}, 0);
	// dispatch({
	// 	type: "setToDateSavings",
	// 	payload: monthExpenses.reduce((prev, curr) => {
	// 		if (curr.category == "Savings") {
	// 			return prev + curr.amount;
	// 		}
	// 		return prev;
	// 	}, 0),
	// });

	console.log(config);
	return config;
}

export { getConfig };
