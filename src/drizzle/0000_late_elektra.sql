CREATE TABLE `budget` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`amount` integer NOT NULL,
	`monthYear` text NOT NULL,
	`needs` integer NOT NULL,
	`wants` integer NOT NULL,
	`savings` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `expenses` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`amount` integer NOT NULL,
	`name` text NOT NULL,
	`category` text NOT NULL,
	`date` text NOT NULL
);
