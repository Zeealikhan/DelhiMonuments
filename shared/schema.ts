import { pgTable, text, serial, integer, boolean, timestamp, varchar } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull().default("user"), // user, admin
  createdAt: timestamp("created_at").defaultNow(),
});

export const monuments = pgTable("monuments", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  alternateNames: text("alternate_names").array(),
  description: text("description").notNull(),
  location: text("location").notNull(),
  coordinates: text("coordinates"), // lat,lng format
  builtYear: text("built_year"),
  builder: text("builder"),
  era: text("era").notNull(), // Delhi Sultanate, Mughal Empire, British Raj, etc.
  region: text("region").notNull(), // Shahjahanabad, Tughlaqabad, etc.
  category: text("category").notNull(), // Fortress, Tomb, Mosque, etc.
  isUnescoSite: boolean("is_unesco_site").default(false),
  visitingHours: text("visiting_hours"),
  entryFee: text("entry_fee"),
  address: text("address"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const sources = pgTable("sources", {
  id: serial("id").primaryKey(),
  monumentId: integer("monument_id").notNull(),
  title: text("title").notNull(),
  author: text("author"),
  volume: text("volume"),
  page: text("page"),
  year: text("year"),
  urduText: text("urdu_text"),
  englishTranslation: text("english_translation"),
  sourceType: text("source_type").notNull(), // manuscript, book, report, inscription
  createdAt: timestamp("created_at").defaultNow(),
});

export const photos = pgTable("photos", {
  id: serial("id").primaryKey(),
  monumentId: integer("monument_id").notNull(),
  uploadedBy: integer("uploaded_by").notNull(),
  filename: text("filename").notNull(),
  caption: text("caption"),
  isVerified: boolean("is_verified").default(false),
  isApproved: boolean("is_approved").default(false),
  verificationCount: integer("verification_count").default(0),
  reportCount: integer("report_count").default(0),
  uploadedAt: timestamp("uploaded_at").defaultNow(),
});

export const photoVerifications = pgTable("photo_verifications", {
  id: serial("id").primaryKey(),
  photoId: integer("photo_id").notNull(),
  userId: integer("user_id").notNull(),
  isCorrect: boolean("is_correct").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertMonumentSchema = createInsertSchema(monuments).omit({
  id: true,
  createdAt: true,
});

export const insertSourceSchema = createInsertSchema(sources).omit({
  id: true,
  createdAt: true,
});

export const insertPhotoSchema = createInsertSchema(photos).omit({
  id: true,
  uploadedAt: true,
});

export const insertPhotoVerificationSchema = createInsertSchema(photoVerifications).omit({
  id: true,
  createdAt: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Monument = typeof monuments.$inferSelect;
export type InsertMonument = z.infer<typeof insertMonumentSchema>;
export type Source = typeof sources.$inferSelect;
export type InsertSource = z.infer<typeof insertSourceSchema>;
export type Photo = typeof photos.$inferSelect;
export type InsertPhoto = z.infer<typeof insertPhotoSchema>;
export type PhotoVerification = typeof photoVerifications.$inferSelect;
export type InsertPhotoVerification = z.infer<typeof insertPhotoVerificationSchema>;

// Extended types for API responses
export type MonumentWithSources = Monument & {
  sources: Source[];
  photos: Photo[];
  photoCount: number;
};

export type PhotoWithUser = Photo & {
  uploader: Pick<User, 'id' | 'username'>;
};

// Database relations
export const usersRelations = relations(users, ({ many }) => ({
  photos: many(photos),
  photoVerifications: many(photoVerifications),
}));

export const monumentsRelations = relations(monuments, ({ many }) => ({
  sources: many(sources),
  photos: many(photos),
}));

export const sourcesRelations = relations(sources, ({ one }) => ({
  monument: one(monuments, {
    fields: [sources.monumentId],
    references: [monuments.id],
  }),
}));

export const photosRelations = relations(photos, ({ one, many }) => ({
  monument: one(monuments, {
    fields: [photos.monumentId],
    references: [monuments.id],
  }),
  uploader: one(users, {
    fields: [photos.uploadedBy],
    references: [users.id],
  }),
  verifications: many(photoVerifications),
}));

export const photoVerificationsRelations = relations(photoVerifications, ({ one }) => ({
  photo: one(photos, {
    fields: [photoVerifications.photoId],
    references: [photos.id],
  }),
  user: one(users, {
    fields: [photoVerifications.userId],
    references: [users.id],
  }),
}));
