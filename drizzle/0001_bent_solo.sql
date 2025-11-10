CREATE TABLE `apiLogs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`serviceId` int NOT NULL,
	`endpoint` varchar(512) NOT NULL,
	`method` varchar(10) NOT NULL,
	`statusCode` int,
	`responseTime` int,
	`success` boolean NOT NULL,
	`errorMessage` text,
	`requestData` text,
	`responseData` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `apiLogs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `apiServices` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`description` text,
	`endpoint` varchar(512) NOT NULL,
	`apiKey` varchar(512),
	`status` enum('active','inactive','error') NOT NULL DEFAULT 'active',
	`serviceType` enum('prescription','inventory','patient','insurance','delivery') NOT NULL,
	`lastHealthCheck` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `apiServices_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `inventory` (
	`id` int AUTO_INCREMENT NOT NULL,
	`medicationName` varchar(255) NOT NULL,
	`genericName` varchar(255),
	`manufacturer` varchar(255),
	`dosageForm` varchar(255) NOT NULL,
	`strength` varchar(255) NOT NULL,
	`quantityInStock` int NOT NULL DEFAULT 0,
	`reorderLevel` int NOT NULL DEFAULT 50,
	`unitPrice` int NOT NULL,
	`expiryDate` timestamp,
	`batchNumber` varchar(255),
	`location` varchar(255),
	`requiresPrescription` boolean NOT NULL DEFAULT true,
	`status` enum('in_stock','low_stock','out_of_stock','expired') NOT NULL DEFAULT 'in_stock',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `inventory_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `patients` (
	`id` int AUTO_INCREMENT NOT NULL,
	`firstName` varchar(255) NOT NULL,
	`lastName` varchar(255) NOT NULL,
	`dateOfBirth` timestamp NOT NULL,
	`email` varchar(320),
	`phone` varchar(50),
	`address` text,
	`insuranceProvider` varchar(255),
	`insuranceNumber` varchar(255),
	`allergies` text,
	`medicalNotes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `patients_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `prescriptions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`patientId` int NOT NULL,
	`prescriptionNumber` varchar(255) NOT NULL,
	`medicationName` varchar(255) NOT NULL,
	`dosage` varchar(255) NOT NULL,
	`quantity` int NOT NULL,
	`refillsRemaining` int NOT NULL DEFAULT 0,
	`prescribedBy` varchar(255) NOT NULL,
	`prescribedDate` timestamp NOT NULL,
	`expiryDate` timestamp NOT NULL,
	`status` enum('pending','active','filled','expired','cancelled') NOT NULL DEFAULT 'pending',
	`instructions` text,
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `prescriptions_id` PRIMARY KEY(`id`),
	CONSTRAINT `prescriptions_prescriptionNumber_unique` UNIQUE(`prescriptionNumber`)
);
