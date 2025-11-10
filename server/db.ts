import { eq, desc, and, gte, lte, like, or } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertUser,
  users,
  apiServices,
  InsertApiService,
  patients,
  InsertPatient,
  prescriptions,
  InsertPrescription,
  inventory,
  InsertInventory,
  apiLogs,
  InsertApiLog,
} from "../drizzle/schema";
import { ENV } from "./_core/env";

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

// ============= User Functions =============

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = "admin";
      updateSet.role = "admin";
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function getUserByPharmacyUsername(username: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.pharmacyUsername, username)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ============= API Services Functions =============

export async function getAllApiServices() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(apiServices).orderBy(desc(apiServices.createdAt));
}

export async function getApiServiceById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(apiServices).where(eq(apiServices.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createApiService(service: InsertApiService) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(apiServices).values(service);
  return result;
}

export async function updateApiService(id: number, service: Partial<InsertApiService>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(apiServices).set(service).where(eq(apiServices.id, id));
}

export async function deleteApiService(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(apiServices).where(eq(apiServices.id, id));
}

// ============= Patients Functions =============

export async function getAllPatients() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(patients).orderBy(desc(patients.createdAt));
}

export async function getPatientById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(patients).where(eq(patients.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function searchPatients(searchTerm: string) {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(patients)
    .where(
      or(
        like(patients.firstName, `%${searchTerm}%`),
        like(patients.lastName, `%${searchTerm}%`),
        like(patients.email, `%${searchTerm}%`)
      )
    )
    .orderBy(desc(patients.createdAt));
}

export async function createPatient(patient: InsertPatient) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(patients).values(patient);
  return result;
}

export async function updatePatient(id: number, patient: Partial<InsertPatient>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(patients).set(patient).where(eq(patients.id, id));
}

export async function deletePatient(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(patients).where(eq(patients.id, id));
}

// ============= Prescriptions Functions =============

export async function getAllPrescriptions() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(prescriptions).orderBy(desc(prescriptions.createdAt));
}

export async function getPrescriptionById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(prescriptions).where(eq(prescriptions.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getPrescriptionsByPatientId(patientId: number) {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(prescriptions)
    .where(eq(prescriptions.patientId, patientId))
    .orderBy(desc(prescriptions.createdAt));
}

export async function createPrescription(prescription: InsertPrescription) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(prescriptions).values(prescription);
  return result;
}

export async function updatePrescription(id: number, prescription: Partial<InsertPrescription>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(prescriptions).set(prescription).where(eq(prescriptions.id, id));
}

export async function deletePrescription(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(prescriptions).where(eq(prescriptions.id, id));
}

// ============= Inventory Functions =============

export async function getAllInventory() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(inventory).orderBy(desc(inventory.createdAt));
}

export async function getInventoryById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(inventory).where(eq(inventory.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getLowStockInventory() {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(inventory)
    .where(or(eq(inventory.status, "low_stock"), eq(inventory.status, "out_of_stock")))
    .orderBy(desc(inventory.createdAt));
}

export async function searchInventory(searchTerm: string) {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(inventory)
    .where(
      or(
        like(inventory.medicationName, `%${searchTerm}%`),
        like(inventory.genericName, `%${searchTerm}%`),
        like(inventory.manufacturer, `%${searchTerm}%`)
      )
    )
    .orderBy(desc(inventory.createdAt));
}

export async function createInventoryItem(item: InsertInventory) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(inventory).values(item);
  return result;
}

export async function updateInventoryItem(id: number, item: Partial<InsertInventory>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(inventory).set(item).where(eq(inventory.id, id));
}

export async function deleteInventoryItem(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(inventory).where(eq(inventory.id, id));
}

// ============= API Logs Functions =============

export async function createApiLog(log: InsertApiLog) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(apiLogs).values(log);
  return result;
}

export async function getApiLogsByServiceId(serviceId: number, limit: number = 100) {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(apiLogs)
    .where(eq(apiLogs.serviceId, serviceId))
    .orderBy(desc(apiLogs.createdAt))
    .limit(limit);
}

export async function getRecentApiLogs(limit: number = 100) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(apiLogs).orderBy(desc(apiLogs.createdAt)).limit(limit);
}
