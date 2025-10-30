// app/api/signup/route.js
import { openDb } from '../../../lib/db';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const SECRET = 'mysecretkey123';

export async function POST(req) {
  try {
    const { email, password } = await req.json();
    const db = openDb();

    // Check if user already exists
    const existing = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    if (existing) {
      return new Response(JSON.stringify({ error: 'User already exists' }), { status: 400 });
    }

    const hashed = await bcrypt.hash(password, 10);
    db.prepare('INSERT INTO users (email, password) VALUES (?, ?)').run(email, hashed);

    // Create JWT token
    const token = jwt.sign({ email }, SECRET, { expiresIn: '1h' });

    return new Response(JSON.stringify({ success: true, token }), {
      status: 201,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('Signup Error:', err);
    return new Response(JSON.stringify({ error: 'Server error' }), { status: 500 });
  }
}
