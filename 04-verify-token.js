// 04-verify-token.js — ✅ SOLUTION
// GOAL: verify a token and read back who it belongs to — and see what happens when a token
//   is tampered with or has expired.
//
// Run it:   pnpm verify-token
// Try this: paste a real token from lab 03 (→ see the payload), then change ONE character
//           in the token and run again (→ verification throws).

import jwt from 'jsonwebtoken';
import { JWT_SECRET } from './config.js';

// Verify a token's signature and expiry, then return its decoded payload.
// THROWS if the token was tampered with (invalid signature) or has expired.
function verifyToken(token) {
  return jwt.verify(token, JWT_SECRET);
}

const run = async () => {
  // A sample token for { sub: 'u_1001', email: 'alice@example.com' } (long-lived, for demo).
  // Generate a fresh one any time with `pnpm sign`.
  const token =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1XzEwMDEiLCJlbWFpbCI6ImFsaWNlQGV4YW1wbGUuY29tIiwiaWF0IjoxNzgxMTk5NzcxLCJleHAiOjIwOTY3NzU3NzF9.JchEBZGoUQ3C0j4wvaNlQtdGOSljKhDGI4fDzuWM-u8';
  const payload = verifyToken(token);

  console.log('Payload:', payload);
};

run();
