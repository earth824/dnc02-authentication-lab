// config.js
// Central lab configuration.
//
// In a REAL app these would come from environment variables (e.g. process.env.JWT_SECRET)
// and would NEVER be committed to git. For this lab we hardcode them so you can focus on
// the auth concepts instead of environment setup.

// The secret used to SIGN and VERIFY JSON Web Tokens.
// Anyone who knows this secret can forge valid tokens — keep it private in production!
export const JWT_SECRET = 'super-secret-camp-key-change-me';

// How long an access token stays valid.
// Accepts strings like "15m", "1h", "7d", or a number of seconds.
export const TOKEN_TTL = '15m';

// bcrypt "cost factor" (a.k.a. work factor / rounds).
// Higher = slower to compute = harder to brute-force. 10 is a sensible default.
// Try bumping it to 12 and notice that hashing takes noticeably longer.
export const BCRYPT_ROUNDS = 10;
