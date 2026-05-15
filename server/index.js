import express from 'express';
import cors from 'cors';
import Database from 'better-sqlite3';
import bcrypt from 'bcryptjs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3001;

// ─── Middleware ───
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
app.use(express.json());

// ─── Database Setup ───
const dbPath = path.join(__dirname, 'medsys.db');
const db = new Database(dbPath);

// Enable WAL mode for better performance
db.pragma('journal_mode = WAL');

// Create users table if it doesn't exist
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    full_name TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

console.log('✅ Database initialized at', dbPath);

// ─── Routes ───

// Root route for quick browser check
app.get('/', (req, res) => {
  res.json({
    message: 'MedSys API is running',
    health: '/api/health',
  });
});

// Register a new user
app.post('/api/auth/register', (req, res) => {
  const { username, email, password, fullName } = req.body;

  // Validation
  if (!username || !email || !password || !fullName) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  if (username.length < 3) {
    return res.status(400).json({ error: 'Username must be at least 3 characters' });
  }

  if (password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters' });
  }

  // Check if username or email already exists
  const existingUser = db.prepare('SELECT id FROM users WHERE username = ? OR email = ?').get(username, email);
  if (existingUser) {
    return res.status(409).json({ error: 'Username or email already exists' });
  }

  // Hash password and insert user
  try {
    const hashedPassword = bcrypt.hashSync(password, 10);
    const stmt = db.prepare('INSERT INTO users (username, email, password, full_name) VALUES (?, ?, ?, ?)');
    const result = stmt.run(username, email, hashedPassword, fullName);

    console.log(`✅ New user registered: ${username} (ID: ${result.lastInsertRowid})`);

    res.status(201).json({
      message: 'Account created successfully',
      user: {
        id: result.lastInsertRowid,
        username,
        email,
        fullName,
      },
    });
  } catch (err) {
    console.error('Registration error:', err);
    res.status(500).json({ error: 'Failed to create account' });
  }
});

// Login
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' });
  }

  // Find user by username or email
  const user = db.prepare('SELECT * FROM users WHERE username = ? OR email = ?').get(username, username);

  if (!user) {
    return res.status(401).json({ error: 'Invalid username or password' });
  }

  // Verify password
  const isValid = bcrypt.compareSync(password, user.password);
  if (!isValid) {
    return res.status(401).json({ error: 'Invalid username or password' });
  }

  console.log(`✅ User logged in: ${user.username}`);

  res.json({
    message: 'Login successful',
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      fullName: user.full_name,
    },
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ─── Start Server ───
app.listen(PORT, () => {
  console.log(`\n🚀 MedSys AI Auth Server running on http://localhost:${PORT}`);
  console.log(`   Database: ${dbPath}\n`);
});
