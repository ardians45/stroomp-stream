import { pgTable, text, timestamp, uuid, numeric } from "drizzle-orm/pg-core";
import { user } from "./auth";
import { stream } from "./stream";

export const donation = pgTable("donation", {
    id: uuid("id").primaryKey().defaultRandom(),
    amount: numeric("amount").notNull(),
    currency: text("currency").notNull(),
    message: text("message"),
    transactionHash: text("transaction_hash").unique(),
    status: text("status").default("pending").notNull(),
    createdAt: timestamp("created_at")
        .$defaultFn(() => new Date())
        .notNull(),
    updatedAt: timestamp("updated_at")
        .$defaultFn(() => new Date())
        .notNull(),
    donorId: text("donor_id")
        .notNull()
        .references(() => user.id, { onDelete: "cascade" }),
    streamId: uuid("stream_id")
        .references(() => stream.id, { onDelete: "set null" }),
});