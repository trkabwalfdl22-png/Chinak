/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * STRATI - Local Storage & IndexedDB Persistence Service
 * Completely offline - data never leaves the client browser.
 */

import { StratProject } from '../types/stratigraphy';
import { SCIENTIFIC_TEMPLATES } from '../constants/templates';

const DB_NAME = 'strati_geology_db';
const DB_VERSION = 1;
const STORE_NAME = 'projects';
const LOCALSTORAGE_BACKUP_KEY = 'strati_projects_cache';

// In-memory store for headless / CLI test execution when window/indexedDB are unavailable
let memoryStore: StratProject[] | null = null;

function hasBrowserStorage(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB is not supported in this environment.'));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => {
      reject(request.error || new Error('Failed to open database'));
    };

    request.onsuccess = () => {
      resolve(request.result);
    };

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
  });
}

export const dbService = {
  async getProjects(): Promise<StratProject[]> {
    if (typeof window === 'undefined') {
      if (!memoryStore || memoryStore.length === 0) {
        memoryStore = [SCIENTIFIC_TEMPLATES[0].createProject()];
      }
      return [...memoryStore];
    }

    try {
      const db = await openDatabase();
      return new Promise<StratProject[]>((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const req = store.getAll();

        req.onsuccess = () => {
          const list = req.result as StratProject[];
          if (!list || list.length === 0) {
            const defaultProj = SCIENTIFIC_TEMPLATES[0].createProject();
            this.saveProject(defaultProj).then(() => {
              resolve([defaultProj]);
            });
          } else {
            resolve(list);
          }
        };

        req.onerror = () => {
          if (hasBrowserStorage()) {
            const local = window.localStorage.getItem(LOCALSTORAGE_BACKUP_KEY);
            if (local) {
              try {
                resolve(JSON.parse(local));
                return;
              } catch (e) {
                console.error(e);
              }
            }
          }
          const defaultProj = SCIENTIFIC_TEMPLATES[0].createProject();
          resolve([defaultProj]);
        };
      });
    } catch {
      if (hasBrowserStorage()) {
        const local = window.localStorage.getItem(LOCALSTORAGE_BACKUP_KEY);
        if (local) {
          try {
            return JSON.parse(local);
          } catch {}
        }
      }
      const defaultProj = SCIENTIFIC_TEMPLATES[0].createProject();
      return [defaultProj];
    }
  },

  async getProject(id: string): Promise<StratProject | null> {
    const all = await this.getProjects();
    return all.find((p) => p.id === id) || null;
  },

  async saveProject(project: StratProject): Promise<void> {
    const updated = {
      ...project,
      updatedAt: new Date().toISOString()
    };

    if (typeof window === 'undefined') {
      if (!memoryStore) {
        memoryStore = [SCIENTIFIC_TEMPLATES[0].createProject()];
      }
      const idx = memoryStore.findIndex((p) => p.id === updated.id);
      if (idx >= 0) memoryStore[idx] = updated;
      else memoryStore.push(updated);
      return;
    }

    try {
      const db = await openDatabase();
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        const req = store.put(updated);
        req.onsuccess = () => resolve();
        req.onerror = () => reject(req.error);
      });
    } catch {
      // Fallback to localStorage below
    }

    if (hasBrowserStorage()) {
      try {
        const all = await this.getProjects();
        const idx = all.findIndex((p) => p.id === updated.id);
        if (idx >= 0) all[idx] = updated;
        else all.push(updated);
        window.localStorage.setItem(LOCALSTORAGE_BACKUP_KEY, JSON.stringify(all));
      } catch (err) {
        console.error('LocalStorage write failed:', err);
      }
    }
  },

  async deleteProject(id: string): Promise<void> {
    if (typeof window === 'undefined') {
      if (memoryStore) {
        memoryStore = memoryStore.filter((p) => p.id !== id);
      }
      return;
    }

    try {
      const db = await openDatabase();
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        const req = store.delete(id);
        req.onsuccess = () => resolve();
        req.onerror = () => reject(req.error);
      });
    } catch {}

    if (hasBrowserStorage()) {
      try {
        const all = (await this.getProjects()).filter((p) => p.id !== id);
        window.localStorage.setItem(LOCALSTORAGE_BACKUP_KEY, JSON.stringify(all));
      } catch {}
    }
  },

  async exportAllProjectsJson(): Promise<string> {
    const projects = await this.getProjects();
    const backup = {
      app: 'Strati',
      schemaVersion: '1.0',
      exportedAt: new Date().toISOString(),
      projectsCount: projects.length,
      projects
    };
    return JSON.stringify(backup, null, 2);
  },

  async importBackupJson(jsonString: string): Promise<{ success: boolean; count: number; error?: string }> {
    try {
      const parsed = JSON.parse(jsonString);
      let projectsToImport: StratProject[] = [];

      if (parsed.app === 'Strati' && Array.isArray(parsed.projects)) {
        projectsToImport = parsed.projects;
      } else if (Array.isArray(parsed)) {
        projectsToImport = parsed;
      } else if (parsed.id && parsed.sections) {
        projectsToImport = [parsed];
      } else {
        return { success: false, count: 0, error: 'Invalid Strati project JSON format' };
      }

      for (const proj of projectsToImport) {
        if (!proj.id || !proj.title || !Array.isArray(proj.sections)) {
          return { success: false, count: 0, error: 'Project data missing essential fields' };
        }
        await this.saveProject(proj);
      }

      return { success: true, count: projectsToImport.length };
    } catch (err) {
      return { success: false, count: 0, error: err instanceof Error ? err.message : 'JSON parse error' };
    }
  }
};
