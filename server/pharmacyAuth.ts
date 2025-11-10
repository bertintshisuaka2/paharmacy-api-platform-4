import bcrypt from 'bcrypt';
import { eq } from 'drizzle-orm';
import { users } from '../drizzle/schema';
import { getDb } from './db';

const BCRYPT_ROUNDS = 12;

/**
 * Hash a password using bcrypt
 */
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, BCRYPT_ROUNDS);
}

/**
 * Compare a plain password with a hashed password
 */
export async function comparePassword(
  plainPassword: string,
  hashedPassword: string
): Promise<boolean> {
  return bcrypt.compare(plainPassword, hashedPassword);
}

/**
 * Set pharmacy credentials for a user
 */
export async function setPharmacyCredentials(
  userId: number,
  username: string,
  password: string
): Promise<{ success: boolean; error?: string }> {
  const db = await getDb();
  if (!db) {
    return { success: false, error: 'Database not available' };
  }

  try {
    // Check if username is already taken
    const existing = await db
      .select()
      .from(users)
      .where(eq(users.pharmacyUsername, username))
      .limit(1);

    if (existing.length > 0 && existing[0].id !== userId) {
      return { success: false, error: 'Username already taken' };
    }

    // Hash password
    const passwordHash = await hashPassword(password);

    // Update user with pharmacy credentials
    await db
      .update(users)
      .set({
        pharmacyUsername: username,
        pharmacyPasswordHash: passwordHash,
        pharmacyCredentialsSet: 1,
        updatedAt: new Date(),
      })
      .where(eq(users.id, userId));

    return { success: true };
  } catch (error) {
    console.error('Error setting pharmacy credentials:', error);
    return { success: false, error: 'Failed to set credentials' };
  }
}

/**
 * Verify pharmacy credentials
 */
export async function verifyPharmacyCredentials(
  username: string,
  password: string
): Promise<{ success: boolean; userId?: number; error?: string }> {
  const db = await getDb();
  if (!db) {
    return { success: false, error: 'Database not available' };
  }

  try {
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.pharmacyUsername, username))
      .limit(1);

    if (!user || !user.pharmacyPasswordHash) {
      return { success: false, error: 'Invalid credentials' };
    }

    const isValid = await comparePassword(password, user.pharmacyPasswordHash);

    if (!isValid) {
      return { success: false, error: 'Invalid credentials' };
    }

    return { success: true, userId: user.id };
  } catch (error) {
    console.error('Error verifying pharmacy credentials:', error);
    return { success: false, error: 'Verification failed' };
  }
}

/**
 * Check if user has pharmacy credentials set
 */
export async function hasPharmacyCredentials(userId: number): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;

  try {
    const [user] = await db
      .select({ pharmacyCredentialsSet: users.pharmacyCredentialsSet })
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);

    return user?.pharmacyCredentialsSet === 1;
  } catch (error) {
    console.error('Error checking pharmacy credentials:', error);
    return false;
  }
}

/**
 * Update pharmacy password
 */
export async function updatePharmacyPassword(
  userId: number,
  newPassword: string
): Promise<{ success: boolean; error?: string }> {
  const db = await getDb();
  if (!db) {
    return { success: false, error: 'Database not available' };
  }

  try {
    const passwordHash = await hashPassword(newPassword);

    await db
      .update(users)
      .set({
        pharmacyPasswordHash: passwordHash,
        updatedAt: new Date(),
      })
      .where(eq(users.id, userId));

    return { success: true };
  } catch (error) {
    console.error('Error updating pharmacy password:', error);
    return { success: false, error: 'Failed to update password' };
  }
}
