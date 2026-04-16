import {
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export const sourceTypeEnum = pgEnum("source_type", ["text", "image"]);

export const songs = pgTable(
  "songs",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    title: text("title").notNull(),
    sourceType: sourceTypeEnum("source_type").notNull(),
    audioUrl: text("audio_url").notNull(),
    durationSec: integer("duration_sec"),
    genre: text("genre"),
    mood: text("mood"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => [index("songs_created_at_idx").on(table.createdAt)],
);

export const prompts = pgTable(
  "prompts",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    songId: uuid("song_id")
      .notNull()
      .references(() => songs.id, { onDelete: "cascade" }),
    type: sourceTypeEnum("type").notNull(),
    textInput: text("text_input"),
    imageUrl: text("image_url"),
    lyriaParams: jsonb("lyria_params"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => [index("prompts_song_id_idx").on(table.songId)],
);

export type Song = typeof songs.$inferSelect;
export type NewSong = typeof songs.$inferInsert;

export type Prompt = typeof prompts.$inferSelect;
export type NewPrompt = typeof prompts.$inferInsert;
