import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { user } from "./auth";
import { stream } from "./stream";

export const chatMessage = pgTable("chat_message", {
    id: uuid("id").primaryKey().defaultRandom(),
    content: text("content").notNull(),
    createdAt: timestamp("created_at")
        .$defaultFn(() => new Date())
        .notNull(),
    userId: text("user_id")
        .notNull()
        .references(() => user.id, { onDelete: "cascade" }),
    streamId: uuid("stream_id")
        .notNull()
        .references(() => stream.id, { onDelete: "cascade" }),
});