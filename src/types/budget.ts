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
type cats = "Needs" | "Wants" | "Savings";

export { cats, configType, countries };
