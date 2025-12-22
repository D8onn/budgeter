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
};
type cats = "Needs" | "Wants" | "Savings";
type Expense = { name: string; amount: string; category: cats };

export { cats, configType, countries, Expense };
