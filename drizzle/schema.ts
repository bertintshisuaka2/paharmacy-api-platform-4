import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean, date } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  // Pharmacy credentials for secondary authentication
  pharmacyUsername: varchar("pharmacyUsername", { length: 20 }).unique(),
  pharmacyPasswordHash: varchar("pharmacyPasswordHash", { length: 255 }),
  pharmacyCredentialsSet: int("pharmacyCredentialsSet").default(0).notNull(), // boolean as int
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * API Services - Tracks external pharmacy service APIs
 */
export const apiServices = mysqlTable("apiServices", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  endpoint: varchar("endpoint", { length: 512 }).notNull(),
  apiKey: varchar("apiKey", { length: 512 }),
  status: mysqlEnum("status", ["active", "inactive", "error"]).default("active").notNull(),
  serviceType: mysqlEnum("serviceType", ["prescription", "inventory", "patient", "insurance", "delivery"]).notNull(),
  lastHealthCheck: timestamp("lastHealthCheck"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ApiService = typeof apiServices.$inferSelect;
export type InsertApiService = typeof apiServices.$inferInsert;

/**
 * Patients - Patient records
 */
export const patients = mysqlTable("patients", {
  id: int("id").autoincrement().primaryKey(),
  firstName: varchar("firstName", { length: 255 }).notNull(),
  lastName: varchar("lastName", { length: 255 }).notNull(),
  dateOfBirth: date("dateOfBirth").notNull(),
  email: varchar("email", { length: 320 }),
  phone: varchar("phone", { length: 50 }),
  address: text("address"),
  insuranceProvider: varchar("insuranceProvider", { length: 255 }),
  insuranceNumber: varchar("insuranceNumber", { length: 255 }),
  allergies: text("allergies"),
  medicalNotes: text("medicalNotes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Patient = typeof patients.$inferSelect;
export type InsertPatient = typeof patients.$inferInsert;

/**
 * Prescriptions - Prescription records
 */
export const prescriptions = mysqlTable("prescriptions", {
  id: int("id").autoincrement().primaryKey(),
  patientId: int("patientId").notNull(),
  prescriptionNumber: varchar("prescriptionNumber", { length: 255 }).notNull().unique(),
  medicationName: varchar("medicationName", { length: 255 }).notNull(),
  dosage: varchar("dosage", { length: 255 }).notNull(),
  quantity: int("quantity").notNull(),
  refillsRemaining: int("refillsRemaining").default(0).notNull(),
  prescribedBy: varchar("prescribedBy", { length: 255 }).notNull(),
  prescribedDate: timestamp("prescribedDate").notNull(),
  expiryDate: timestamp("expiryDate").notNull(),
  status: mysqlEnum("status", ["pending", "active", "filled", "expired", "cancelled"]).default("pending").notNull(),
  instructions: text("instructions"),
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Prescription = typeof prescriptions.$inferSelect;
export type InsertPrescription = typeof prescriptions.$inferInsert;

/**
 * Inventory - Medication stock tracking
 */
export const inventory = mysqlTable("inventory", {
  id: int("id").autoincrement().primaryKey(),
  medicationName: varchar("medicationName", { length: 255 }).notNull(),
  genericName: varchar("genericName", { length: 255 }),
  manufacturer: varchar("manufacturer", { length: 255 }),
  dosageForm: varchar("dosageForm", { length: 255 }).notNull(),
  strength: varchar("strength", { length: 255 }).notNull(),
  quantityInStock: int("quantityInStock").default(0).notNull(),
  reorderLevel: int("reorderLevel").default(50).notNull(),
  unitPrice: int("unitPrice").notNull(),
  expiryDate: timestamp("expiryDate"),
  batchNumber: varchar("batchNumber", { length: 255 }),
  location: varchar("location", { length: 255 }),
  requiresPrescription: boolean("requiresPrescription").default(true).notNull(),
  status: mysqlEnum("status", ["in_stock", "low_stock", "out_of_stock", "expired"]).default("in_stock").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Inventory = typeof inventory.$inferSelect;
export type InsertInventory = typeof inventory.$inferInsert;

/**
 * API Logs - Track API calls and responses
 */
export const apiLogs = mysqlTable("apiLogs", {
  id: int("id").autoincrement().primaryKey(),
  serviceId: int("serviceId").notNull(),
  endpoint: varchar("endpoint", { length: 512 }).notNull(),
  method: varchar("method", { length: 10 }).notNull(),
  statusCode: int("statusCode"),
  responseTime: int("responseTime"),
  success: boolean("success").notNull(),
  errorMessage: text("errorMessage"),
  requestData: text("requestData"),
  responseData: text("responseData"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ApiLog = typeof apiLogs.$inferSelect;
export type InsertApiLog = typeof apiLogs.$inferInsert;
