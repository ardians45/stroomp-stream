import { pgTable, text, timestamp, boolean, integer, uuid } from "drizzle-orm/pg-core";
import { user } from "./auth";

export const stream = pgTable("stream", {
    id: uuid("id").primaryKey().defaultRandom(),
    title: text("title").notNull(),
    description: text("description"),
    streamKey: text("stream_key").notNull().unique(),
    isActive: boolean("is_active").default(false).notNull(),
    viewerCount: integer("viewer_count").default(0).notNull(),
    thumbnailUrl: text("thumbnail_url"),
    startedAt: timestamp("started_at"),
    endedAt: timestamp("ended_at"),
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