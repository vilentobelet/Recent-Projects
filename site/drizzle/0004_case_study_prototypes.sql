CREATE TABLE `case_study_prototypes` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`case_name` text NOT NULL,
	`kind` text NOT NULL,
	`link` text DEFAULT '' NOT NULL,
	`password` text DEFAULT '' NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `case_study_prototypes_case_kind` ON `case_study_prototypes` (`case_name`,`kind`);
