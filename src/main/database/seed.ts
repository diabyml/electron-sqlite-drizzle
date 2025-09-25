// src/main/database/seed.ts
import { dbManager } from "./index";
import { getSingletonUserService } from "./services/userService";

// Simple user data
const usersData = [
  { name: "John Doe", email: "john.doe@example.com" },
  { name: "Jane Smith", email: "jane.smith@example.com" },
  { name: "Mike Johnson", email: "mike.johnson@example.com" },
  { name: "Sarah Wilson", email: "sarah.wilson@example.com" },
  { name: "David Brown", email: "david.brown@example.com" },
];

async function seedDatabase() {
  try {
    console.log("🌱 Starting database seed...");

    // Initialize database
    dbManager.initialize();
    const userService = getSingletonUserService();

    let createdCount = 0;
    let skippedCount = 0;

    console.log(`📊 Seeding ${usersData.length} users...`);

    for (const userData of usersData) {
      try {
        // Check if user already exists
        const existingUser = await userService.getUserByEmail(userData.email);

        if (existingUser) {
          console.log(`⏩ User already exists: ${userData.email}`);
          skippedCount++;
          continue;
        }

        // Create new user
        const user = await userService.createUser(userData);
        console.log(`✅ Created user: ${user.name} (${user.email})`);
        createdCount++;
      } catch (error) {
        if (
          error instanceof Error &&
          error.message.includes("UNIQUE constraint failed")
        ) {
          console.log(`⏩ User already exists: ${userData.email}`);
          skippedCount++;
        } else {
          console.error(`❌ Error creating user ${userData.email}:`, error);
        }
      }
    }

    console.log("\n🎉 Seed completed!");
    console.log(`✅ Created: ${createdCount} users`);
    console.log(`⏩ Skipped: ${skippedCount} users (already existed)`);
    console.log(`📊 Total: ${usersData.length} users processed`);
  } catch (error) {
    console.error("❌ Seed failed:", error);
  } finally {
    // Close database connection
    dbManager.close();
    console.log("🔒 Database connection closed");
  }
}

// Run if this file is executed directly
if (require.main === module) {
  seedDatabase()
    .then(() => process.exit(0))
    .catch(() => process.exit(1));
}

export default seedDatabase;
