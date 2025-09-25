// src/main/ipc/handlers.ts
import { ipcMain } from "electron";
import { getSingletonUserService } from "../database/services/userService";

export function setupIpcHandlers() {
  const userService = getSingletonUserService();

  // User handlers
  ipcMain.handle("users:create", async (_, userData) => {
    try {
      return await userService.createUser(userData);
    } catch (error) {
      console.error("Error creating user:", error);
      throw new Error(
        `Failed to create user: ${error instanceof Error ? error.message : "Unknown error"}`
      );
    }
  });

  ipcMain.handle("users:getAll", async () => {
    try {
      return await userService.getAllUsers();
    } catch (error) {
      console.error("Error getting users:", error);
      throw new Error(
        `Failed to get users: ${error instanceof Error ? error.message : "Unknown error"}`
      );
    }
  });

  ipcMain.handle("users:getById", async (_, id: number) => {
    try {
      return await userService.getUserById(id);
    } catch (error) {
      console.error("Error getting user:", error);
      throw new Error(
        `Failed to get user: ${error instanceof Error ? error.message : "Unknown error"}`
      );
    }
  });

  ipcMain.handle("users:update", async (_, id: number, userData) => {
    try {
      return await userService.updateUser(id, userData);
    } catch (error) {
      console.error("Error updating user:", error);
      throw new Error(
        `Failed to update user: ${error instanceof Error ? error.message : "Unknown error"}`
      );
    }
  });

  ipcMain.handle("users:delete", async (_, id: number) => {
    try {
      return await userService.deleteUser(id);
    } catch (error) {
      console.error("Error deleting user:", error);
      throw new Error(
        `Failed to delete user: ${error instanceof Error ? error.message : "Unknown error"}`
      );
    }
  });
}
