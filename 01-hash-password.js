// 01-hash-password.js — ✅ SOLUTION
// GOAL: turn a plaintext password into a bcrypt hash — the only form you should ever store.
//
// Run it:   pnpm hash
// Try this: run it twice. The hash is DIFFERENT each time, even for the same password.
//           That's the random "salt" bcrypt mixes in, so two users with the same password
//           don't get the same hash.

import bcrypt from 'bcrypt';
import { BCRYPT_ROUNDS } from './config.js';

// Hash a plaintext password. bcrypt.hash is async; it bakes the cost factor + a random salt
// into the returned 60-character string (e.g. $2b$10$...).
async function hashPassword(password) {
  return await bcrypt.hash(password, BCRYPT_ROUNDS);
}

const run = async () => {
  const password = 'devnest';
  const hash = await hashPassword(password);

  console.log('Password :', password);
  console.log('Hash     :', hash);
};

run();
