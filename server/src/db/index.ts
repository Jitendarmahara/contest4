// src/db/index.ts
import { drizzle } from "drizzle-orm/node-sqlite";

// Pass the same file path string declared in your drizzle.config.ts
export const db = drizzle("sqlite.db");
