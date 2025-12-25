import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const expenses = sqliteTable("expenses", {
	id: integer("id").primaryKey({ autoIncrement: true }),
	amount: integer("amount").notNull(),
	name: text("name").notNull(),
	category: text("category", { enum: ["Wants", "Needs", "Savings"] }).notNull(),
	date: text("date").notNull(),
	monthYear: text("monthYear").notNull(),
});

export const budget = sqliteTable("budget", {
	id: integer("id").primaryKey({ autoIncrement: true }),
	amount: integer("amount").notNull(),
	monthYear: text("monthYear").notNull().unique(),
	needs: integer("needs").notNull(),
	wants: integer("wants").notNull(),
	savings: integer("savings").notNull(),
});
