# Database Architecture

## Overview

CoMusic uses a minimal relational database to persist generated songs and their prompts. There is no authentication, user accounts, or credit system — the app works out of the box for anyone.

The schema has two tables: **songs** and **prompts**.

---

## Tables

### `songs`

Stores every generated song and its metadata.

| Column         | Type        | Constraints             | Description                                   |
| -------------- | ----------- | ----------------------- | --------------------------------------------- |
| `id`           | `uuid`      | PK                      | Unique song identifier                        |
| `title`        | `varchar`   | NOT NULL                | Auto-generated or user-defined title          |
| `source_type`  | `enum`      | NOT NULL                | `text` or `image`                             |
| `audio_url`    | `text`      | NOT NULL                | URL to the stored audio file (MP3/WAV)        |
| `duration_sec` | `integer`   | NULLABLE                | Track duration in seconds                     |
| `genre`        | `varchar`   | NULLABLE                | Selected genre (e.g. lo-fi, jazz, pop)        |
| `mood`         | `varchar`   | NULLABLE                | Mood tag (e.g. happy, melancholic, energetic) |
| `created_at`   | `timestamp` | NOT NULL, default now() | Generation timestamp                          |

---

### `prompts`

Records the prompt used to generate each song.

| Column         | Type        | Constraints             | Description                            |
| -------------- | ----------- | ----------------------- | -------------------------------------- |
| `id`           | `uuid`      | PK                      | Unique prompt identifier               |
| `song_id`      | `uuid`      | FK → `songs.id`         | The song this prompt produced          |
| `type`         | `enum`      | NOT NULL                | `text` or `image`                      |
| `text_input`   | `text`      | NULLABLE                | Raw text prompt (when type = `text`)   |
| `image_url`    | `text`      | NULLABLE                | Source image URL (when type = `image`) |
| `lyria_params` | `jsonb`     | NULLABLE                | Raw parameters sent to the Lyria API   |
| `created_at`   | `timestamp` | NOT NULL, default now() | When the prompt was submitted          |

---

## Relationships

```
songs ──< prompts
```

---

## Indexes

| Table     | Index on     | Reason                     |
| --------- | ------------ | -------------------------- |
| `prompts` | `song_id`    | Join prompt to its song    |
| `songs`   | `created_at` | List songs ordered by date |

---

## Enums

```sql
CREATE TYPE source_type AS ENUM ('text', 'image');
```

---

## Notes

- All primary keys are UUIDs to avoid enumerable IDs in URLs.
- `lyria_params` uses `jsonb` to store generation parameters flexibly as the Lyria API evolves.
- No auth or session data is stored — the app is stateless from a user perspective.
