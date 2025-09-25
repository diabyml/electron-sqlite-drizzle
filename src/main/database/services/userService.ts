// src/main/database/services/userService.ts
import { eq, desc } from "drizzle-orm";
import { dbManager, schema } from "../index";

export class UserService {
  private getDb() {
    return dbManager.getDatabase();
  }

  async createUser(
    userData: Omit<schema.InsertUser, "id" | "createdAt" | "updatedAt">
  ) {
    const now = new Date();

    const result = await this.getDb()
      .insert(schema.users)
      .values({
        ...userData,
        createdAt: now,
        updatedAt: now,
      })
      .returning();

    return result[0];
  }

  async getUserById(id: number) {
    const result = await this.getDb()
      .select()
      .from(schema.users)
      .where(eq(schema.users.id, id))
      .limit(1);

    return result[0] || null;
  }

  async getUserByEmail(email: string) {
    const result = await this.getDb()
      .select()
      .from(schema.users)
      .where(eq(schema.users.email, email))
      .limit(1);

    return result[0] || null;
  }

  async getAllUsers() {
    return await this.getDb()
      .select()
      .from(schema.users)
      .orderBy(desc(schema.users.createdAt));
  }

  async updateUser(id: number, userData: Partial<schema.InsertUser>) {
    const result = await this.getDb()
      .update(schema.users)
      .set({
        ...userData,
        updatedAt: new Date(),
      })
      .where(eq(schema.users.id, id))
      .returning();

    return result[0] || null;
  }

  async deleteUser(id: number) {
    const result = await this.getDb()
      .delete(schema.users)
      .where(eq(schema.users.id, id))
      .returning();

    return result[0] || null;
  }
}

// Export as a function that returns a new instance
export const getUserService = () => new UserService();

// Or export a singleton instance with lazy initialization
let userServiceInstance: UserService | null = null;

export const getSingletonUserService = (): UserService => {
  if (!userServiceInstance) {
    userServiceInstance = new UserService();
  }
  return userServiceInstance;
};
