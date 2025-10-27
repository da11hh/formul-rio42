import { db } from "../server/db";
import { configurationsWhatsapp } from "@shared/schema";
import type { InsertConfiguration, Configuration } from "@shared/schema";
import { eq } from "drizzle-orm";

// Interface for storage operations
export interface IStorage {
  // Configuration methods
  getConfiguration(userIdWhatsapp: string): Promise<Configuration | undefined>;
  setConfiguration(config: InsertConfiguration): Promise<Configuration>;
}

// PostgreSQL storage implementation using Drizzle ORM
export class DbStorage implements IStorage {
  async getConfiguration(userIdWhatsapp: string): Promise<Configuration | undefined> {
    const results = await db
      .select()
      .from(configurationsWhatsapp)
      .where(eq(configurationsWhatsapp.userIdWhatsapp, userIdWhatsapp))
      .limit(1);
    
    return results[0];
  }

  async setConfiguration(config: InsertConfiguration): Promise<Configuration> {
    const userId = config.userIdWhatsapp || "default";
    
    // Check if configuration already exists
    const existing = await this.getConfiguration(userId);
    
    if (existing) {
      // Update existing configuration
      const updated = await db
        .update(configurationsWhatsapp)
        .set({
          apiUrlWhatsapp: config.apiUrlWhatsapp,
          apiKeyWhatsapp: config.apiKeyWhatsapp,
          instanceWhatsapp: config.instanceWhatsapp,
          updatedAtWhatsapp: new Date(),
        })
        .where(eq(configurationsWhatsapp.userIdWhatsapp, userId))
        .returning();
      
      return updated[0];
    } else {
      // Insert new configuration
      const inserted = await db
        .insert(configurationsWhatsapp)
        .values({
          userIdWhatsapp: userId,
          apiUrlWhatsapp: config.apiUrlWhatsapp,
          apiKeyWhatsapp: config.apiKeyWhatsapp,
          instanceWhatsapp: config.instanceWhatsapp,
        })
        .returning();
      
      return inserted[0];
    }
  }
}

export const storage: IStorage = new DbStorage();
