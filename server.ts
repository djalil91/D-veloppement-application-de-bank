import express from 'express';
import { createServer as createViteServer } from 'vite';
import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';

// Setup SQLite database
const db = new Database('database.sqlite');
const schema = fs.readFileSync(path.join(process.cwd(), 'schema.sql'), 'utf8');
db.exec(schema);

// Seed transaction and card data if empty
const txCount: number = db.prepare('SELECT COUNT(*) as count FROM transactions').get()?.count || 0;
if (txCount === 0) {
  const insertTx = db.prepare('INSERT INTO transactions (id, date, type, amount, card, status) VALUES (?, ?, ?, ?, ?, ?)');
  for (let i = 0; i < 25; i++) {
    const id = `TX-${(100000 + i * Math.random() * 1000).toFixed(0)}`;
    const date = `16/04/2026 14:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`;
    const type = ['Retrait DAB', 'Paiement TPE', 'E-Commerce'][Math.floor(Math.random() * 3)];
    const amount = `${(Math.random() * 50000 + 1000).toFixed(2)} DZD`;
    const card = `**** **** **** ${Math.floor(Math.random() * 9000 + 1000)}`;
    insertTx.run(id, date, type, amount, card, 'Approuvée');
  }
}

const cardCount: number = db.prepare('SELECT COUNT(*) as count FROM cards').get()?.count || 0;
if (cardCount === 0) {
  const insertCard = db.prepare('INSERT INTO cards (id, client, number, type, status, expiry, limits) VALUES (?, ?, ?, ?, ?, ?, ?)');
  const defaultCards = [
    { id: '1', client: 'Sarl Tech Algerie', number: '**** **** **** 4590', type: 'Corporate Gold', status: 'Active', expiry: '12/28', limits: '500,000 DZD / mois' },
    { id: '2', client: 'EURL Import Export', number: '**** **** **** 8821', type: 'Business Platinum', status: 'Bloquée', expiry: '09/27', limits: '1,000,000 DZD / mois' },
    { id: '3', client: 'Pharmacie Centrale', number: '**** **** **** 3341', type: 'Pro Classic', status: 'Active', expiry: '03/26', limits: '250,000 DZD / mois' },
    { id: '4', client: 'BTP Construction', number: '**** **** **** 1198', type: 'Corporate Gold', status: 'Expirée', expiry: '01/25', limits: '500,000 DZD / mois' }
  ];
  defaultCards.forEach(c => insertCard.run(c.id, c.client, c.number, c.type, c.status, c.expiry, c.limits));
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  
  // Users
  app.get('/api/users', (req, res) => {
    const users = db.prepare('SELECT * FROM users').all();
    res.json(users);
  });
  
  app.post('/api/users', (req, res) => {
    const { id, name, email, role, lastLogin, status, color } = req.body;
    try {
      db.prepare('INSERT INTO users (id, name, email, role, lastLogin, status, color) VALUES (?, ?, ?, ?, ?, ?, ?)')
        .run(id, name, email, role, lastLogin, status, color);
      res.json({ success: true });
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  app.put('/api/users/:id', (req, res) => {
    const { name, role } = req.body;
    try {
      db.prepare('UPDATE users SET name = ?, role = ? WHERE id = ?').run(name, role, req.params.id);
      res.json({ success: true });
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  // Cards
  app.get('/api/cards', (req, res) => {
    const cards = db.prepare('SELECT * FROM cards').all();
    res.json(cards);
  });

  app.post('/api/cards', (req, res) => {
    const { id, client, number, type, status, expiry, limits } = req.body;
    try {
      db.prepare('INSERT INTO cards (id, client, number, type, status, expiry, limits) VALUES (?, ?, ?, ?, ?, ?, ?)')
        .run(id, client, number, type, status, expiry, limits);
      res.json({ success: true });
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  app.put('/api/cards/:id/block', (req, res) => {
    try {
      db.prepare("UPDATE cards SET status = 'Bloquée' WHERE id = ?").run(req.params.id);
      res.json({ success: true });
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  // Transactions
  app.get('/api/transactions', (req, res) => {
    const tx = db.prepare('SELECT * FROM transactions').all();
    res.json(tx);
  });

  // Alerts
  app.get('/api/alerts', (req, res) => {
    const alerts = db.prepare('SELECT * FROM alerts').all();
    res.json(alerts);
  });


  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
