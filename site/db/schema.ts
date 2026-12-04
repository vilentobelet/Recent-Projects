import { integer, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";
export const products = sqliteTable("products", { id: integer("id").primaryKey({ autoIncrement: true }), industry: text("industry").notNull(), name: text("name").notNull(), idea: text("idea").notNull(), impact: text("impact").notNull().default(""), role: text("role").notNull().default("Lead Product Designer"), timeline: text("timeline").notNull().default("2024–2025"), link: text("link").notNull(), figmaLink: text("figma_link").notNull().default(""), websiteLink: text("website_link").notNull().default(""), password: text("password").notNull().default(""), color: text("color").notNull().default("orange"), logoUrl: text("logo_url").notNull().default(""), featured: integer("featured", { mode: "boolean" }).notNull().default(false), sortOrder: integer("sort_order").notNull().default(0), createdAt: integer("created_at").notNull(), updatedAt: integer("updated_at").notNull() });

export const boardProfile = sqliteTable("board_profile", {
  id: integer("id").primaryKey(),
  linkedinUrl: text("linkedin_url").notNull().default(""),
  avatarUrl: text("avatar_url").notNull().default(""),
  updatedAt: integer("updated_at").notNull(),
});

// Prototype links shown on a case study (one row per case + device). Passwords are public by design, like product passwords.
export const caseStudyPrototypes = sqliteTable("case_study_prototypes", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  caseName: text("case_name").notNull(),
  kind: text("kind").notNull(),
  link: text("link").notNull().default(""),
  password: text("password").notNull().default(""),
  updatedAt: integer("updated_at").notNull(),
}, (table) => [uniqueIndex("case_study_prototypes_case_kind").on(table.caseName, table.kind)]);
