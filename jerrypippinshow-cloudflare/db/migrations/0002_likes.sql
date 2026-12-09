-- Visitor likes. One like per visitor per show; visitor_id is a random id kept in the browser.
CREATE TABLE show_likes (
  show_slug   TEXT NOT NULL,
  visitor_id  TEXT NOT NULL,
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (show_slug, visitor_id)
);
CREATE INDEX idx_show_likes_show ON show_likes (show_slug);
