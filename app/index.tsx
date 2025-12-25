import { BudgetContext } from "@/src/context/budget";
import * as schema from "@/src/db/schema";
import { budget } from "@/src/db/schema";
import { getConfig } from "@/src/helper/config";
import { getMonthYear } from "@/src/helper/time";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/expo-sqlite";
import { Redirect } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import React, { useContext, useEffect, useState } from "react";

export default function App() {
	const config = useContext(BudgetContext);

	const expoDb = useSQLiteContext();
	const [hasBudget, setHasBudget] = useState(false);
	// making a drizzle instance of db
	const drizzleDB = drizzle(expoDb, { schema });

	useEffect(() => {
		getConfig(config, drizzleDB);
		const result = drizzleDB
			.select()
			.from(budget)
			.where(eq(budget.monthYear, getMonthYear()))
			.all();
		setHasBudget(result.length > 0);
	}, []);

	if (hasBudget) {
		console.log("redirect to tabs");
		return <Redirect href={"/(tabs)"} />;
	}
	return <Redirect href={"/setup"} />;
}
