import { pgTable, text, timestamp, integer, uuid } from "drizzle-orm/pg-core";
import { user } from "./auth";
import { stream } from "./stream";
import { donation } from "./donation";

export const streamStats = pgTable("stream_stats", {
    id: uuid("id").primaryKey().defaultRandom(),
    totalViewers: integer("total_viewers").default(0).notNull(),
    maxViewers: integer("max_viewers").default(0).notNull(),
    totalDonations: integer("total_donations").default(0).notNull(),
    totalDonationAmount: text("total_donation_amount").default("0").notNull(),
    createdAt: timestamp("created_at")
        .$defaultFn(() => new Date())
        .notNull(),
    updatedAt: timestamp("updated_at")
        .$defaultFn(() => new Date())
        .notNull(),
    streamId: uuid("stream_id")
        .notNull()
        .references(() => stream.id, { onDelete: "cascade" }),
});

export const userStats = pgTable("user_stats", {
    id: uuid("id").primaryKey().defaultRandom(),
    totalStreams: integer("total_streams").default(0).notNull(),
    totalViewers: integer("total_viewers").default(0).notNull(),
    totalDonations: integer("total_donations").default(0).notNull(),
    totalDonationAmount: text("total_donation_amount").default("0").notNull(),
    createdAt: timestamp("created_at")
        .$defaultFn(() => new Date())
        .notNull(),
    updatedAt: timestamp("updated_at")
        .$defaultFn(() => new Date())
        .notNull(),
    userId: text("user_id")
        .notNull()
        .references(() => user.id, { onDelete: "cascade" }),
});