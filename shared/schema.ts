import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  email: text("email").notNull(),
  role: text("role").notNull().default("user"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const applications = pgTable("applications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  version: text("version").notNull(),
  status: text("status").notNull(), // pending, in-progress, completed, failed
  deploymentProgress: integer("deployment_progress").default(0),
  aiConfidenceScore: integer("ai_confidence_score"),
  vmCount: integer("vm_count").default(0),
  packagedBy: varchar("packaged_by").references(() => users.id),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const vmInstances = pgTable("vm_instances", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  region: text("region").notNull(), // uk-south, uk-west
  status: text("status").notNull(), // running, stopped, deploying
  cpuUsage: integer("cpu_usage").default(0),
  memoryUsage: integer("memory_usage").default(0),
  cost: integer("cost_pence_per_hour").default(0), // in pence per hour
  applicationId: varchar("application_id").references(() => applications.id),
  createdAt: timestamp("created_at").defaultNow(),
});

export const aiAutomations = pgTable("ai_automations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  type: text("type").notNull(), // azure-openai, github-copilot, auto-packaging
  status: text("status").notNull(), // enabled, disabled, error
  config: jsonb("config"),
  lastRun: timestamp("last_run"),
  successCount: integer("success_count").default(0),
  errorCount: integer("error_count").default(0),
});

export const deploymentLogs = pgTable("deployment_logs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  applicationId: varchar("application_id").references(() => applications.id),
  message: text("message").notNull(),
  level: text("level").notNull(), // info, warning, error
  timestamp: timestamp("timestamp").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  email: true,
  role: true,
});

export const insertApplicationSchema = createInsertSchema(applications).pick({
  name: true,
  version: true,
  status: true,
  deploymentProgress: true,
  aiConfidenceScore: true,
  vmCount: true,
});

export const insertVmInstanceSchema = createInsertSchema(vmInstances).pick({
  name: true,
  region: true,
  status: true,
  cpuUsage: true,
  memoryUsage: true,
  cost: true,
  applicationId: true,
});

export const insertAiAutomationSchema = createInsertSchema(aiAutomations).pick({
  name: true,
  type: true,
  status: true,
  config: true,
});

export const insertDeploymentLogSchema = createInsertSchema(deploymentLogs).pick({
  applicationId: true,
  message: true,
  level: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertApplication = z.infer<typeof insertApplicationSchema>;
export type Application = typeof applications.$inferSelect;

export type InsertVmInstance = z.infer<typeof insertVmInstanceSchema>;
export type VmInstance = typeof vmInstances.$inferSelect;

export type InsertAiAutomation = z.infer<typeof insertAiAutomationSchema>;
export type AiAutomation = typeof aiAutomations.$inferSelect;

export type InsertDeploymentLog = z.infer<typeof insertDeploymentLogSchema>;
export type DeploymentLog = typeof deploymentLogs.$inferSelect;
