import { configType } from "@/src/types/budget";

export function configReducer(
	config: configType,
	action: { type: string; payload: any }
) {
	switch (action.type) {
		case "setGross":
			return { ...config, gross: action.payload };
		case "setMonthly": {
			console.log(action);
			return { ...config, netMonthly: action.payload };
		}
		case "setCountry":
			return { ...config, country: action.payload };
		case "setRegion":
			return { ...config, region: action.payload };
		case "setNeeds":
			return { ...config, Needs: action.payload };
		case "setWants":
			return { ...config, Wants: action.payload };
		case "setSavings":
			return { ...config, Savings: action.payload };
		default:
			return config;
	}
}
