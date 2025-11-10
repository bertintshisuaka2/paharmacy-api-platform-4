ALTER TABLE `users` ADD `pharmacyUsername` varchar(20);--> statement-breakpoint
ALTER TABLE `users` ADD `pharmacyPasswordHash` varchar(255);--> statement-breakpoint
ALTER TABLE `users` ADD `pharmacyCredentialsSet` int DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `users` ADD CONSTRAINT `users_pharmacyUsername_unique` UNIQUE(`pharmacyUsername`);