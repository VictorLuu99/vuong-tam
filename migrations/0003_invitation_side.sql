ALTER TABLE invitations ADD COLUMN side TEXT NOT NULL DEFAULT 'both'
  CHECK (side IN ('both', 'groom', 'bride'));
