CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  role TEXT NOT NULL,
  lastLogin TEXT,
  status TEXT NOT NULL,
  color TEXT
);

CREATE TABLE IF NOT EXISTS cards (
  id TEXT PRIMARY KEY,
  client TEXT NOT NULL,
  number TEXT NOT NULL,
  type TEXT NOT NULL,
  status TEXT NOT NULL,
  expiry TEXT NOT NULL,
  limits TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS transactions (
  id TEXT PRIMARY KEY,
  date TEXT NOT NULL,
  type TEXT NOT NULL,
  amount TEXT NOT NULL,
  card TEXT NOT NULL,
  status TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS alerts (
  id TEXT PRIMARY KEY,
  rule TEXT NOT NULL,
  card TEXT NOT NULL,
  location TEXT NOT NULL,
  amount TEXT NOT NULL,
  risk TEXT NOT NULL,
  riskColor TEXT NOT NULL,
  date TEXT NOT NULL,
  status TEXT NOT NULL
);

-- Seed initial basic data if tables are empty
INSERT OR IGNORE INTO users (id, name, email, role, lastLogin, status, color) VALUES 
('1', 'Ahmed Directeur', 'ahmed.d@cpa-bank.dz', 'Administrateur', 'Il y a 5 min', 'Actif', 'bg-emerald-100 text-emerald-800'),
('2', 'Karim Analyste', 'karim.a@cpa-bank.dz', 'Analyste Fraude', 'Il y a 1 heure', 'Actif', 'bg-emerald-100 text-emerald-800'),
('3', 'Amina Manager', 'amina.m@cpa-bank.dz', 'Superviseur', 'Hier à 14:30', 'Actif', 'bg-emerald-100 text-emerald-800'),
('4', 'Youssef Agent', 'youssef.a@cpa-bank.dz', 'Consultation', '01/04/2026', 'Inactif', 'bg-slate-100 text-slate-800');

INSERT OR IGNORE INTO alerts (id, rule, card, location, amount, risk, riskColor, date, status) VALUES 
('ALT-8890', 'Montant Anormal', '**** 4590', 'Alger (TPE)', '125,000 DZD', 'Élevé', 'bg-red-100 text-red-800', '16/04 14:23', 'À traiter'),
('ALT-8891', 'Lieu Inhabituel', '**** 3341', 'Paris (E-Com)', '2,500 EUR', 'Élevé', 'bg-red-100 text-red-800', '16/04 11:10', 'En cours'),
('ALT-8892', 'Tentatives Multiples', '**** 8821', 'Oran (DAB)', '45,000 DZD', 'Moyen', 'bg-amber-100 text-amber-800', '16/04 09:45', 'À traiter'),
('ALT-8893', 'Achat Nuit', '**** 1198', 'Annaba (TPE)', '12,500 DZD', 'Faible', 'bg-blue-100 text-blue-800', '16/04 03:30', 'Résolu');
