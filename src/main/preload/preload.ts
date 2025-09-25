// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts

// src/main/preload/preload.ts
import { contextBridge, ipcRenderer } from "electron";

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld("electronAPI", {
  // User methods
  users: {
    create: (userData: any) => ipcRenderer.invoke("users:create", userData),
    getAll: () => ipcRenderer.invoke("users:getAll"),
    getById: (id: number) => ipcRenderer.invoke("users:getById", id),
    update: (id: number, userData: any) =>
      ipcRenderer.invoke("users:update", id, userData),
    delete: (id: number) => ipcRenderer.invoke("users:delete", id),
  },
});

// Types for the exposed API
export type ElectronAPI = {
  users: {
    create: (userData: any) => Promise<any>;
    getAll: () => Promise<any[]>;
    getById: (id: number) => Promise<any>;
    update: (id: number, userData: any) => Promise<any>;
    delete: (id: number) => Promise<any>;
  };
};

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}
