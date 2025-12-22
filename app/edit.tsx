import { BudgetContext, BudgetDispatchContext } from "@/src/context/budget";
import { configReducer } from "@/src/hooks/configReducer";
import SetupScreen from "@/src/screens/setup_screen";
import React, { useReducer } from "react";
type countries = "USA" | "Canada" | "UK";
type configType = {
	gross: string;
	netMonthly: string;
	country: countries;
	region: string;
	Needs: number;
	Wants: number;
	Savings: number;
};

export default function SetupApp() {
	const [config, dispatch] = useReducer(configReducer, {
		gross: "",
		netMonthly: "",
		country: "USA" as countries,
		region: "",
		Needs: 50,
		Wants: 30,
		Savings: 20,
	});

	return (
		<BudgetContext value={config as configType}>
			<BudgetDispatchContext value={dispatch}>
				<SetupScreen />
			</BudgetDispatchContext>
		</BudgetContext>
	);
}
