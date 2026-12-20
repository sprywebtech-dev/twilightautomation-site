-- migrations/0001_create_leads.sql
-- Creates the table where every form lead is saved (D1 database "twilightautomation-leads").
-- Apply with: npm run db:migrate   (not by pasting into the dashboard console,
-- which leaves the migration unrecorded)
CREATE TABLE IF NOT EXISTS leads (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at   INTEGER NOT NULL,          -- Unix timestamp (seconds)
  form_name    TEXT,
  name         TEXT,
  first_name   TEXT,
  last_name    TEXT,
  company      TEXT,
  email        TEXT NOT NULL,
  phone        TEXT,
  service      TEXT,                      -- consultation form dropdown
  services     TEXT,                      -- quick quote checkboxes, comma-separated
  details      TEXT,
  message      TEXT,
  page_url     TEXT,
  ip           TEXT,
  email_sent   INTEGER NOT NULL DEFAULT 0 -- 1 = Brevo accepted the email
);
CREATE INDEX IF NOT EXISTS idx_leads_ip_created ON leads (ip, created_at);
