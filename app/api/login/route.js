import { openDb } from '@/lib/db';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const SECRET = 'mysecretkey123'; 

export async function POST(req) {
  try {
    const { email, password } = await req.json();
    const db = openDb();

    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    if (!user) {
      return Response.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return Response.json({ error: 'Invalid email or password' }, { status: 401 });
    }


    const token = jwt.sign({ id: user.id, email: user.email }, SECRET, { expiresIn: '1h' });

    return Response.json({ success: true, token });
  } catch (err) {
    console.error('Login Error:', err);
    return Response.json({ error: 'Server error' }, { status: 500 });
  }
}
