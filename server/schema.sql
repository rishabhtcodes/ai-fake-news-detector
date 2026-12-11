CREATE TABLE IF NOT EXISTS checks (
  id TEXT PRIMARY KEY,
  session_id TEXT NOT NULL,
  headline TEXT NOT NULL,
  content TEXT NOT NULL,
  verdict TEXT NOT NULL,
  confidence INTEGER NOT NULL,
  bias_score INTEGER NOT NULL,
  red_flags TEXT NOT NULL,
  reasoning TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_checks_session ON checks(session_id, created_at DESC);