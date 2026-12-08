-- The Jerry Pippin Show: initial D1 schema.
-- Shapes mirror the interfaces in src/data/mock.ts.

CREATE TABLE collections (
  slug        TEXT PRIMARY KEY,
  name        TEXT NOT NULL,
  blurb       TEXT NOT NULL,
  image_id    TEXT NOT NULL,
  sort_order  INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE shows (
  id            TEXT PRIMARY KEY,
  slug          TEXT NOT NULL UNIQUE,
  title         TEXT NOT NULL,
  collection    TEXT NOT NULL,            -- collections.slug, or 'highlights'
  air_date      TEXT,                     -- ISO date; NULL = [TBD]
  host          TEXT,
  guest         TEXT,
  network       TEXT,
  format        TEXT,                     -- e.g. Live broadcast, Replay, Slideshow video
  duration_sec  INTEGER,
  audio_url     TEXT NOT NULL,            -- /media/audio/<file>.mp3 (R2) or a static path
  description   TEXT NOT NULL,
  transcript    TEXT,                     -- filled by the Workers AI Whisper job later
  image_id      TEXT NOT NULL,
  featured      INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX idx_shows_collection ON shows (collection);
CREATE INDEX idx_shows_air_date   ON shows (air_date);

CREATE TABLE highlights (
  id          TEXT PRIMARY KEY,
  slug        TEXT NOT NULL UNIQUE,
  tag         TEXT NOT NULL,
  title       TEXT NOT NULL,
  body        TEXT NOT NULL,
  meta        TEXT NOT NULL,
  cta         TEXT NOT NULL,
  image_id    TEXT NOT NULL,
  show_slug   TEXT NOT NULL,              -- shows.slug this highlight opens
  sort_order  INTEGER NOT NULL DEFAULT 0
);

-- "Pippin Place" columns. body is a JSON array of paragraphs.
CREATE TABLE columns (
  id            TEXT PRIMARY KEY,
  slug          TEXT NOT NULL UNIQUE,
  title         TEXT NOT NULL,
  published_at  TEXT NOT NULL,
  excerpt       TEXT NOT NULL,
  body          TEXT NOT NULL,
  read_minutes  INTEGER NOT NULL DEFAULT 1,
  image_id      TEXT NOT NULL
);

-- Contact form submissions (broken links, memories, advertising, other).
-- Not written to yet: the form is still preview-only. Reserved for the Worker + Resend step.
CREATE TABLE reports (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  topic       TEXT NOT NULL,
  name        TEXT NOT NULL,
  email       TEXT NOT NULL,
  show_slug   TEXT,
  message     TEXT NOT NULL,
  status      TEXT NOT NULL DEFAULT 'new'
);
