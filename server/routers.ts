import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import * as db from "./db";
import * as pharmacyAuth from "./pharmacyAuth";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Pharmacy Authentication (secondary layer)
  pharmacyAuth: router({
    // Check if current user has pharmacy credentials
    hasCredentials: protectedProcedure.query(async ({ ctx }) => {
      if (!ctx.user) return { hasCredentials: false };
      const has = await pharmacyAuth.hasPharmacyCredentials(ctx.user.id);
      return { hasCredentials: has };
    }),
    
    // Set pharmacy credentials (first time setup)
    setCredentials: protectedProcedure
      .input(
        z.object({
          username: z.string().min(3).max(20).regex(/^[a-zA-Z0-9]+$/, "Username must be alphanumeric"),
          password: z.string().min(8).regex(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
            "Password must contain uppercase, lowercase, and number"
          ),
        })
      )
      .mutation(async ({ ctx, input }) => {
        if (!ctx.user) {
          throw new Error("Not authenticated");
        }
        
        const result = await pharmacyAuth.setPharmacyCredentials(
          ctx.user.id,
          input.username,
          input.password
        );
        
        if (!result.success) {
          throw new Error(result.error || "Failed to set credentials");
        }
        
        return { success: true };
      }),
    
    // Verify pharmacy credentials
    verify: protectedProcedure
      .input(
        z.object({
          username: z.string(),
          password: z.string(),
        })
      )
      .mutation(async ({ input }) => {
        const result = await pharmacyAuth.verifyPharmacyCredentials(
          input.username,
          input.password
        );
        
        if (!result.success) {
          throw new Error(result.error || "Invalid credentials");
        }
        
        return { success: true, userId: result.userId };
      }),
    
    // Update pharmacy password
    updatePassword: protectedProcedure
      .input(
        z.object({
          newPassword: z.string().min(8).regex(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
            "Password must contain uppercase, lowercase, and number"
          ),
        })
      )
      .mutation(async ({ ctx, input }) => {
        if (!ctx.user) {
          throw new Error("Not authenticated");
        }
        
        const result = await pharmacyAuth.updatePharmacyPassword(
          ctx.user.id,
          input.newPassword
        );
        
        if (!result.success) {
          throw new Error(result.error || "Failed to update password");
        }
        
        return { success: true };
      }),
    
    // Admin: Reset user's pharmacy password
    adminResetPassword: protectedProcedure
      .input(
        z.object({
          username: z.string(),
          newPassword: z.string().min(8).regex(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
            "Password must contain uppercase, lowercase, and number"
          ),
        })
      )
      .mutation(async ({ ctx, input }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          throw new Error("Admin access required");
        }
        
        // Find user by pharmacy username
        const targetUser = await db.getUserByPharmacyUsername(input.username);
        if (!targetUser) {
          throw new Error("User not found");
        }
        
        const result = await pharmacyAuth.updatePharmacyPassword(
          targetUser.id,
          input.newPassword
        );
        
        if (!result.success) {
          throw new Error(result.error || "Failed to reset password");
        }
        
        return { success: true };
      }),
  }),

  // API Services Management
  apiServices: router({
    list: protectedProcedure.query(async () => {
      return await db.getAllApiServices();
    }),
    getById: protectedProcedure.input(z.object({ id: z.number() })).query(async ({ input }) => {
      return await db.getApiServiceById(input.id);
    }),
    create: protectedProcedure
      .input(
        z.object({
          name: z.string().min(1),
          description: z.string().optional(),
          endpoint: z.string().url(),
          apiKey: z.string().optional(),
          serviceType: z.enum(["prescription", "inventory", "patient", "insurance", "delivery"]),
        })
      )
      .mutation(async ({ input }) => {
        await db.createApiService(input);
        return { success: true };
      }),
    update: protectedProcedure
      .input(
        z.object({
          id: z.number(),
          name: z.string().min(1).optional(),
          description: z.string().optional(),
          endpoint: z.string().url().optional(),
          apiKey: z.string().optional(),
          status: z.enum(["active", "inactive", "error"]).optional(),
          serviceType: z.enum(["prescription", "inventory", "patient", "insurance", "delivery"]).optional(),
        })
      )
      .mutation(async ({ input }) => {
        const { id, ...updates } = input;
        await db.updateApiService(id, updates);
        return { success: true };
      }),
    delete: protectedProcedure.input(z.object({ id: z.number() })).mutation(async ({ input }) => {
      await db.deleteApiService(input.id);
      return { success: true };
    }),
  }),

  // Patients Management
  patients: router({
    list: protectedProcedure.query(async () => {
      return await db.getAllPatients();
    }),
    getById: protectedProcedure.input(z.object({ id: z.number() })).query(async ({ input }) => {
      return await db.getPatientById(input.id);
    }),
    search: protectedProcedure.input(z.object({ searchTerm: z.string() })).query(async ({ input }) => {
      return await db.searchPatients(input.searchTerm);
    }),
    create: protectedProcedure
      .input(
        z.object({
          firstName: z.string().min(1),
          lastName: z.string().min(1),
          dateOfBirth: z.date(),
          email: z.string().email().optional(),
          phone: z.string().optional(),
          address: z.string().optional(),
          insuranceProvider: z.string().optional(),
          insuranceNumber: z.string().optional(),
          allergies: z.string().optional(),
          medicalNotes: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        await db.createPatient(input);
        return { success: true };
      }),
    update: protectedProcedure
      .input(
        z.object({
          id: z.number(),
          firstName: z.string().min(1).optional(),
          lastName: z.string().min(1).optional(),
          dateOfBirth: z.date().optional(),
          email: z.string().email().optional(),
          phone: z.string().optional(),
          address: z.string().optional(),
          insuranceProvider: z.string().optional(),
          insuranceNumber: z.string().optional(),
          allergies: z.string().optional(),
          medicalNotes: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const { id, ...updates } = input;
        await db.updatePatient(id, updates);
        return { success: true };
      }),
    delete: protectedProcedure.input(z.object({ id: z.number() })).mutation(async ({ input }) => {
      await db.deletePatient(input.id);
      return { success: true };
    }),
  }),

  // Prescriptions Management
  prescriptions: router({
    list: protectedProcedure.query(async () => {
      return await db.getAllPrescriptions();
    }),
    getById: protectedProcedure.input(z.object({ id: z.number() })).query(async ({ input }) => {
      return await db.getPrescriptionById(input.id);
    }),
    getByPatientId: protectedProcedure.input(z.object({ patientId: z.number() })).query(async ({ input }) => {
      return await db.getPrescriptionsByPatientId(input.patientId);
    }),
    create: protectedProcedure
      .input(
        z.object({
          patientId: z.number(),
          medicationName: z.string().min(1, "Medication name is required"),
          dosage: z.string().min(1, "Dosage is required"),
          quantity: z.number().int().positive("Quantity must be positive"),
          prescribedBy: z.string().min(1, "Prescriber name is required"),
          refillsRemaining: z.number().int().nonnegative().default(3),
          // Auto-generated fields
          prescriptionNumber: z.string().optional(),
          prescribedDate: z.date().optional(),
          expiryDate: z.date().optional(),
          status: z.enum(["pending", "active", "filled", "expired", "cancelled"]).default("active"),
          instructions: z.string().optional(),
          notes: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        // Generate prescription number if not provided
        const rxNumber = input.prescriptionNumber || `RX${Date.now().toString().slice(-6)}`;
        const prescribedDate = input.prescribedDate || new Date();
        const expiryDate = input.expiryDate || new Date(Date.now() + 365 * 24 * 60 * 60 * 1000); // 1 year from now
        
        await db.createPrescription({
          ...input,
          prescriptionNumber: rxNumber,
          prescribedDate,
          expiryDate,
        });
        return { success: true };
      }),
    update: protectedProcedure
      .input(
        z.object({
          id: z.number(),
          patientId: z.number().optional(),
          prescriptionNumber: z.string().min(1).optional(),
          medicationName: z.string().min(1).optional(),
          dosage: z.string().min(1).optional(),
          quantity: z.number().int().positive().optional(),
          refillsRemaining: z.number().int().nonnegative().optional(),
          prescribedBy: z.string().min(1).optional(),
          prescribedDate: z.date().optional(),
          expiryDate: z.date().optional(),
          status: z.enum(["pending", "active", "filled", "expired", "cancelled"]).optional(),
          instructions: z.string().optional(),
          notes: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const { id, ...updates } = input;
        await db.updatePrescription(id, updates);
        return { success: true };
      }),
    delete: protectedProcedure.input(z.object({ id: z.number() })).mutation(async ({ input }) => {
      await db.deletePrescription(input.id);
      return { success: true };
    }),
  }),

  // Inventory Management
  inventory: router({
    list: protectedProcedure.query(async () => {
      return await db.getAllInventory();
    }),
    getById: protectedProcedure.input(z.object({ id: z.number() })).query(async ({ input }) => {
      return await db.getInventoryById(input.id);
    }),
    getLowStock: protectedProcedure.query(async () => {
      return await db.getLowStockInventory();
    }),
    search: protectedProcedure.input(z.object({ searchTerm: z.string() })).query(async ({ input }) => {
      return await db.searchInventory(input.searchTerm);
    }),
    create: protectedProcedure
      .input(
        z.object({
          medicationName: z.string().min(1, "Medication name is required"),
          quantityInStock: z.number().int().positive("Quantity must be a positive number"),
          manufacturer: z.string().min(1, "Supplier is required"),
          // Optional fields with defaults
          genericName: z.string().optional(),
          dosageForm: z.string().default("Tablet"),
          strength: z.string().default("N/A"),
          reorderLevel: z.number().int().nonnegative().default(50),
          unitPrice: z.number().int().default(0),
          expiryDate: z.date().optional(),
          batchNumber: z.string().optional(),
          location: z.string().optional(),
          requiresPrescription: z.boolean().default(true),
          status: z.enum(["in_stock", "low_stock", "out_of_stock", "expired"]).default("in_stock"),
        })
      )
      .mutation(async ({ input }) => {
        await db.createInventoryItem(input);
        return { success: true };
      }),
    update: protectedProcedure
      .input(
        z.object({
          id: z.number(),
          medicationName: z.string().min(1).optional(),
          genericName: z.string().optional(),
          manufacturer: z.string().optional(),
          dosageForm: z.string().min(1).optional(),
          strength: z.string().min(1).optional(),
          quantityInStock: z.number().int().nonnegative().optional(),
          reorderLevel: z.number().int().nonnegative().optional(),
          unitPrice: z.number().int().positive().optional(),
          expiryDate: z.date().optional(),
          batchNumber: z.string().optional(),
          location: z.string().optional(),
          requiresPrescription: z.boolean().optional(),
          status: z.enum(["in_stock", "low_stock", "out_of_stock", "expired"]).optional(),
        })
      )
      .mutation(async ({ input }) => {
        const { id, ...updates } = input;
        await db.updateInventoryItem(id, updates);
        return { success: true };
      }),
    delete: protectedProcedure.input(z.object({ id: z.number() })).mutation(async ({ input }) => {
      await db.deleteInventoryItem(input.id);
      return { success: true };
    }),
  }),

  // API Logs
  apiLogs: router({
    getByServiceId: protectedProcedure
      .input(z.object({ serviceId: z.number(), limit: z.number().default(100) }))
      .query(async ({ input }) => {
        return await db.getApiLogsByServiceId(input.serviceId, input.limit);
      }),
    getRecent: protectedProcedure.input(z.object({ limit: z.number().default(100) })).query(async ({ input }) => {
      return await db.getRecentApiLogs(input.limit);
    }),
  }),

  // Dashboard Stats
  dashboard: router({
    getStats: protectedProcedure.query(async () => {
      const [services, patients, prescriptions, inventoryItems] = await Promise.all([
        db.getAllApiServices(),
        db.getAllPatients(),
        db.getAllPrescriptions(),
        db.getAllInventory(),
      ]);

      const activeServices = services.filter((s) => s.status === "active").length;
      const activePrescriptions = prescriptions.filter((p) => p.status === "active").length;
      const lowStockItems = inventoryItems.filter(
        (i) => i.status === "low_stock" || i.status === "out_of_stock"
      ).length;

      return {
        totalServices: services.length,
        activeServices,
        totalPatients: patients.length,
        totalPrescriptions: prescriptions.length,
        activePrescriptions,
        totalInventoryItems: inventoryItems.length,
        lowStockItems,
      };
    }),
  }),
});

export type AppRouter = typeof appRouter;
