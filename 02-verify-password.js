// 02-verify-password.js — ✅ SOLUTION
// GOAL: check whether a plaintext password matches a stored bcrypt hash —
//   WITHOUT ever "decrypting" the hash (you can't: hashing is one-way). bcrypt re-hashes
//   the candidate password using the salt stored inside the hash, then compares.
//
// Run it:   pnpm verify
// Try this: paste a real hash from lab 01, check the right password (→ true),
//           then change the password to a wrong one and run again (→ false).

import bcrypt from 'bcrypt';

// Compare a plaintext password against a stored hash. Returns true/false.
// Note: no rounds value needed here — the cost factor + salt live inside the hash itself.
async function verifyPassword(password, hash) {
  return await bcrypt.compare(password, hash);
}

const run = async () => {
  const password = 'devnest';
  // A real bcrypt hash of 'devnest' (produced by lab 01):
  const hash = '$2b$10$OSlO1r5Tcm8sip21Z5p8sup5V47pZVfqPuhAxO.iaEmM3unX7X8T.';
  const matches = await verifyPassword(password, hash);

  console.log('Password    :', password);
  console.log('Matches hash:', matches);
};

run();
