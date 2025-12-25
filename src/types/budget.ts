type countries = "USA" | "Canada" | "UK";
type configType = {
	netMonthly: string;
	Needs: number;
	Wants: number;
	Savings: number;
	expenses: Array<Expense>;
	monthlyNeeds: number;
	monthlyWants: number;
	monthlySavings: number;
	toDateNeeds: number;
	toDateWants: number;
	toDateSavings: number;
	changing: boolean;
};
type cats = "Needs" | "Wants" | "Savings";
type Expense = {
	id: number;
	name: string;
	amount: string | number;
	category: cats;
	date: string;
	monthYear: string;
};
type Budget = {
	id: number;
	amount: number;
	monthYear: string;
	Needs: number;
	Wants: number;
	Savings: number;
};

export { Budget, cats, configType, countries, Expense };
