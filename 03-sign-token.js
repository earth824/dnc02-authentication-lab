// 03-sign-token.js — ✅ SOLUTION
// GOAL: create a signed JWT access token that identifies a user (by id + email).
//
// Run it:   pnpm sign
//
// A JWT looks like:  xxxxx.yyyyy.zzzzz   =   header . payload . signature   (base64url).
// The payload is only SIGNED, not encrypted — anyone can read it. So NEVER put secrets
// or passwords in a token payload.
// Try this: sign a token, copy it, and paste it at https://jwt.io to see the three parts.

import jwt from 'jsonwebtoken';
import { JWT_SECRET, TOKEN_TTL } from './config.js';

// Create a signed token identifying the user:
//   - sub:   the user id (the standard "subject" claim — who the token is about)
//   - email: an extra claim
//   - expiresIn: the token lifetime from config (jwt adds the "exp" claim for us)
function signToken(id, email) {
  return jwt.sign({ sub: id, email }, JWT_SECRET, { expiresIn: TOKEN_TTL });
}

const run = async () => {
  const id = 'u_1001';
  const email = 'alice@example.com';
  const token = signToken(id, email);

  console.log(`Access token for "${email}" (id: ${id}):`);
  console.log(token);
  console.log('\nTip: paste it at https://jwt.io to inspect the header/payload/signature.');
};

run();
