import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error("DATABASE_URL environment variable is not set");
  process.exit(1);
}

const connection = await mysql.createConnection(DATABASE_URL);
const db = drizzle(connection);

console.log("🌱 Seeding database with mock pharmacy data...");

// Seed API Services
console.log("Creating API services...");
await db.execute(`
  INSERT INTO apiServices (name, description, endpoint, apiKey, status, serviceType, lastHealthCheck)
  VALUES
    ('RxConnect API', 'Prescription management and verification service', 'https://api.rxconnect.example.com/v1', 'rxc_key_12345', 'active', 'prescription', NOW()),
    ('MedStock Pro', 'Real-time inventory tracking and ordering', 'https://api.medstock.example.com', 'msp_token_67890', 'active', 'inventory', NOW()),
    ('PatientHub', 'Patient records and medical history', 'https://api.patienthub.example.com/api', 'ph_secret_abcde', 'active', 'patient', NOW()),
    ('InsureLink', 'Insurance verification and claims processing', 'https://api.insurelink.example.com', 'il_key_fghij', 'inactive', 'insurance', NOW()),
    ('PharmaDrive', 'Delivery coordination and tracking', 'https://api.pharmadrive.example.com/v2', 'pd_api_klmno', 'active', 'delivery', NOW())
`);

// Seed Patients
console.log("Creating patient records...");
await db.execute(`
  INSERT INTO patients (firstName, lastName, dateOfBirth, email, phone, address, insuranceProvider, insuranceNumber, allergies, medicalNotes)
  VALUES
    ('John', 'Smith', '1985-03-15', 'john.smith@email.com', '555-0101', '123 Main St, Springfield, IL 62701', 'BlueCross BlueShield', 'BC123456789', 'Penicillin', 'Type 2 Diabetes'),
    ('Sarah', 'Johnson', '1992-07-22', 'sarah.j@email.com', '555-0102', '456 Oak Ave, Springfield, IL 62702', 'Aetna', 'AET987654321', 'None', 'Hypertension'),
    ('Michael', 'Williams', '1978-11-08', 'm.williams@email.com', '555-0103', '789 Pine Rd, Springfield, IL 62703', 'United Healthcare', 'UHC456789123', 'Sulfa drugs', 'Asthma'),
    ('Emily', 'Brown', '2001-05-30', 'emily.brown@email.com', '555-0104', '321 Elm St, Springfield, IL 62704', 'Cigna', 'CIG789123456', 'Latex', 'None'),
    ('David', 'Martinez', '1965-09-12', 'david.m@email.com', '555-0105', '654 Maple Dr, Springfield, IL 62705', 'Medicare', 'MED321654987', 'Aspirin', 'Heart disease, High cholesterol')
`);

// Seed Prescriptions
console.log("Creating prescriptions...");
await db.execute(`
  INSERT INTO prescriptions (patientId, prescriptionNumber, medicationName, dosage, quantity, refillsRemaining, prescribedBy, prescribedDate, expiryDate, status, instructions, notes)
  VALUES
    (1, 'RX001234', 'Metformin', '500mg', 90, 3, 'Dr. Amanda Chen', '2024-01-15 10:30:00', '2025-01-15 10:30:00', 'active', 'Take twice daily with meals', 'Monitor blood sugar levels'),
    (1, 'RX001235', 'Lisinopril', '10mg', 30, 2, 'Dr. Amanda Chen', '2024-02-01 14:15:00', '2025-02-01 14:15:00', 'active', 'Take once daily in the morning', 'For blood pressure control'),
    (2, 'RX002341', 'Amlodipine', '5mg', 30, 5, 'Dr. Robert Kim', '2024-01-20 09:00:00', '2025-01-20 09:00:00', 'active', 'Take once daily', 'Monitor blood pressure'),
    (3, 'RX003456', 'Albuterol Inhaler', '90mcg', 1, 1, 'Dr. Lisa Patel', '2024-03-10 11:45:00', '2025-03-10 11:45:00', 'active', 'Use as needed for breathing difficulty', 'Rescue inhaler'),
    (3, 'RX003457', 'Fluticasone', '250mcg', 1, 2, 'Dr. Lisa Patel', '2024-03-10 11:45:00', '2025-03-10 11:45:00', 'active', 'Inhale twice daily', 'Maintenance medication'),
    (4, 'RX004567', 'Amoxicillin', '500mg', 21, 0, 'Dr. James Wilson', '2024-11-01 16:20:00', '2024-11-15 16:20:00', 'filled', 'Take three times daily for 7 days', 'For sinus infection'),
    (5, 'RX005678', 'Atorvastatin', '40mg', 90, 3, 'Dr. Maria Garcia', '2024-02-15 13:30:00', '2025-02-15 13:30:00', 'active', 'Take once daily at bedtime', 'For cholesterol management'),
    (5, 'RX005679', 'Aspirin', '81mg', 90, 3, 'Dr. Maria Garcia', '2024-02-15 13:30:00', '2025-02-15 13:30:00', 'active', 'Take once daily', 'For heart health')
`);

// Seed Inventory
console.log("Creating inventory items...");
await db.execute(`
  INSERT INTO inventory (medicationName, genericName, manufacturer, dosageForm, strength, quantityInStock, reorderLevel, unitPrice, expiryDate, batchNumber, location, requiresPrescription, status)
  VALUES
    ('Metformin', 'Metformin HCl', 'Teva Pharmaceuticals', 'Tablet', '500mg', 500, 100, 15, '2026-12-31 00:00:00', 'MET2024A', 'A-12', true, 'in_stock'),
    ('Lisinopril', 'Lisinopril', 'Sandoz', 'Tablet', '10mg', 350, 100, 12, '2026-06-30 00:00:00', 'LIS2024B', 'A-15', true, 'in_stock'),
    ('Amlodipine', 'Amlodipine Besylate', 'Mylan', 'Tablet', '5mg', 280, 100, 18, '2026-09-30 00:00:00', 'AML2024C', 'A-18', true, 'in_stock'),
    ('Albuterol Inhaler', 'Albuterol Sulfate', 'GSK', 'Inhaler', '90mcg', 45, 50, 3500, '2025-08-31 00:00:00', 'ALB2024D', 'B-05', true, 'low_stock'),
    ('Fluticasone', 'Fluticasone Propionate', 'GSK', 'Inhaler', '250mcg', 38, 40, 4200, '2025-10-31 00:00:00', 'FLU2024E', 'B-06', true, 'low_stock'),
    ('Amoxicillin', 'Amoxicillin', 'Aurobindo', 'Capsule', '500mg', 600, 150, 8, '2025-12-31 00:00:00', 'AMX2024F', 'A-22', true, 'in_stock'),
    ('Atorvastatin', 'Atorvastatin Calcium', 'Pfizer', 'Tablet', '40mg', 420, 100, 25, '2026-11-30 00:00:00', 'ATO2024G', 'A-25', true, 'in_stock'),
    ('Aspirin', 'Acetylsalicylic Acid', 'Bayer', 'Tablet', '81mg', 800, 200, 5, '2027-03-31 00:00:00', 'ASP2024H', 'C-10', false, 'in_stock'),
    ('Ibuprofen', 'Ibuprofen', 'Advil', 'Tablet', '200mg', 15, 200, 8, '2025-05-31 00:00:00', 'IBU2024I', 'C-12', false, 'out_of_stock'),
    ('Acetaminophen', 'Acetaminophen', 'Tylenol', 'Tablet', '500mg', 650, 200, 6, '2026-07-31 00:00:00', 'ACE2024J', 'C-14', false, 'in_stock'),
    ('Omeprazole', 'Omeprazole', 'AstraZeneca', 'Capsule', '20mg', 320, 100, 22, '2026-04-30 00:00:00', 'OME2024K', 'A-30', true, 'in_stock'),
    ('Levothyroxine', 'Levothyroxine Sodium', 'Synthroid', 'Tablet', '50mcg', 280, 100, 18, '2026-08-31 00:00:00', 'LEV2024L', 'A-32', true, 'in_stock')
`);

// Seed API Logs
console.log("Creating API logs...");
await db.execute(`
  INSERT INTO apiLogs (serviceId, endpoint, method, statusCode, responseTime, success, errorMessage, requestData, responseData)
  VALUES
    (1, '/prescriptions/verify', 'POST', 200, 145, true, NULL, '{"prescriptionId": "RX001234"}', '{"verified": true, "status": "active"}'),
    (1, '/prescriptions/verify', 'POST', 200, 132, true, NULL, '{"prescriptionId": "RX002341"}', '{"verified": true, "status": "active"}'),
    (2, '/inventory/check', 'GET', 200, 98, true, NULL, '{"medicationId": "MET500"}', '{"available": true, "quantity": 500}'),
    (3, '/patients/lookup', 'GET', 200, 156, true, NULL, '{"patientId": "P001"}', '{"found": true, "name": "John Smith"}'),
    (4, '/insurance/verify', 'POST', 503, 5000, false, 'Service temporarily unavailable', '{"policyNumber": "BC123456789"}', NULL),
    (5, '/delivery/schedule', 'POST', 200, 234, true, NULL, '{"orderId": "ORD123", "address": "123 Main St"}', '{"scheduled": true, "eta": "2024-11-08T14:00:00Z"}'),
    (2, '/inventory/update', 'PUT', 200, 112, true, NULL, '{"medicationId": "ALB90", "quantity": 45}', '{"updated": true}'),
    (1, '/prescriptions/refill', 'POST', 200, 167, true, NULL, '{"prescriptionId": "RX001234"}', '{"refilled": true, "refillsRemaining": 2}')
`);

console.log("✅ Database seeded successfully!");

await connection.end();
process.exit(0);
