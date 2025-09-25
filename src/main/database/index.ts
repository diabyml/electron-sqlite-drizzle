// src/main/database/index.ts
import { drizzle } from "drizzle-orm/better-sqlite3";
import Database from "better-sqlite3";
import { migrate } from "drizzle-orm/better-sqlite3/migrator";
import * as schema from "./schema"; // Import the schema
import path from "path";
import { app } from "electron";

class DatabaseManager {
  private static instance: DatabaseManager;
  private db: ReturnType<typeof drizzle> | null = null;
  private sqlite: Database.Database | null = null;
  private isInitialized = false;

  // Export the schema as a public static property
  public static schema = schema;

  private constructor() {}

  static getInstance(): DatabaseManager {
    if (!DatabaseManager.instance) {
      DatabaseManager.instance = new DatabaseManager();
    }
    return DatabaseManager.instance;
  }

  initialize() {
    if (this.isInitialized) return this.db;

    const dbPath =
      process.env.NODE_ENV === "development"
        ? path.join(process.cwd(), "dev.db")
        : path.join(app.getPath("userData"), "app.db");

    console.log("📦 Database path:", dbPath);

    this.sqlite = new Database(dbPath);
    this.sqlite.pragma("journal_mode = WAL");
    this.sqlite.pragma("foreign_keys = ON");

    this.db = drizzle(this.sqlite, { schema });

    // Run migrations
    try {
      const migrationsFolder = path.join(__dirname, "migrations");
      migrate(this.db, { migrationsFolder });
      console.log("✅ Database migrations applied successfully");
    } catch (error) {
      console.error("❌ Database migration error:", error);
    }

    this.isInitialized = true;
    return this.db;
  }

  getDatabase() {
    if (!this.isInitialized || !this.db) {
      throw new Error("Database not initialized. Call initialize() first.");
    }
    return this.db;
  }

  isDbInitialized(): boolean {
    return this.isInitialized;
  }

  close() {
    if (this.sqlite) {
      this.sqlite.close();
      this.db = null;
      this.sqlite = null;
      this.isInitialized = false;
    }
  }
}

export const dbManager = DatabaseManager.getInstance();
export { schema }; // Also export schema directly
