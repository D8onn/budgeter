import { configType } from "@/src/types/budget";

export function configReducer(
	config: configType,
	action: { type: string; payload: any }
) {
	switch (action.type) {
		case "setMonthly": {
			return { ...config, netMonthly: action.payload };
		}
		case "setExpenses": {
			return { ...config, expenses: [...config.expenses, action.payload] };
		}
		case "setMonthlyNeeds": {
			return { ...config, monthlyNeeds: action.payload };
		}
		case "setMonthlyWants": {
			return { ...config, monthlyWants: action.payload };
		}
		case "setMonthlySavings": {
			return { ...config, monthlySavings: action.payload };
		}
		case "setToDateNeeds": {
			return { ...config, toDateNeeds: action.payload };
		}
		case "setToDateWants": {
			return { ...config, toDateWants: action.payload };
		}
		case "setToDateSavings": {
			return { ...config, toDateSavings: action.payload };
		}
		case "setNeeds": {
			return { ...config, Needs: action.payload };
		}
		case "setWants": {
			return { ...config, Wants: action.payload };
		}
		case "setSavings": {
			return { ...config, Savings: action.payload };
		}
		case "setChanging": {
			return { ...config, changing: action.payload };
		}
		default:
			return config;
	}
}
