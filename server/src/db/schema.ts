import { int, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

export const Projects = sqliteTable("projects", {
  id: int().primaryKey({ autoIncrement: true }),

  name: text().notNull(),

  rootPath: text("root_path").notNull(),

  createdAt: text("created_at")
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),
});

export const Sessions = sqliteTable("sessions", {
  id: int().primaryKey({ autoIncrement: true }),

  projectId: int("project_id")
    .notNull()
    .references(() => Projects.id, { onDelete: "cascade" }),

  status: text({
    enum: ["ACTIVE", "CLOSED"],
  })
    .notNull()
    .default("ACTIVE"),

  createdAt: text("created_at")
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),
});

export const Messages = sqliteTable("messages", {
  id: int().primaryKey({ autoIncrement: true }),

  sessionId: int("session_id")
    .notNull()
    .references(() => Sessions.id, { onDelete: "cascade" }),

  role: text({
    enum: ["USER", "SYSTEM"],
  }).notNull(),

  content: text().notNull(),

  createdAt: text("created_at")
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),
});