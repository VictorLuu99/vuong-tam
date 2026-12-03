CREATE TABLE invitations (
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL CHECK (kind IN ('friend', 'group')),
  name TEXT NOT NULL CHECK (length(name) BETWEEN 1 AND 180)
);
