import styles from "@/src/styles/styles";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Tabs } from "expo-router";
import React from "react";
export default function TabLayout() {
	return (
		<Tabs
			screenOptions={{
				headerShown: false,
			}}
		>
			<Tabs.Screen
				name="index"
				options={{
					title: "Home",
					tabBarLabel: "Home",
					tabBarStyle: styles.expenseTabBar,
					tabBarIcon: ({ color, size }) => (
						<FontAwesome6 name="house-chimney" color={color} size={size} />
					),
				}}
			/>
			<Tabs.Screen
				name="summary"
				options={{
					title: "Summary",

					tabBarLabel: "Summary",
					tabBarStyle: styles.summaryTabBar,
					tabBarIcon: ({ color, size }) => (
						<MaterialIcons name="summarize" color={color} size={size} />
					),
				}}
			/>
			<Tabs.Screen
				name="history"
				options={{
					title: "History",

					tabBarLabel: "History",
					tabBarStyle: styles.summaryTabBar,
					tabBarIcon: ({ color, size }) => (
						<FontAwesome name="history" size={size} color={color} />
					),
				}}
			/>
		</Tabs>
	);
}
