// 04-verify-token.js
// GOAL: verify a token and read back who it belongs to — and see what happens when a token
//   is tampered with or has expired.
//
// Run it:   pnpm verify-token
// Try this: paste a real token from lab 03 (→ see the payload), then change ONE character
//           in the token and run again (→ verification fails).

// TODO 1: Import everything this script needs to verify a token.
//         (One of them — the JWT secret — lives in the config file.)

// TODO 2: Write a function called `verifyToken` that takes a `token`, verifies it, and RETURNS
//         the decoded payload (e.g. { sub, email, iat, exp }). If the token has been tampered
//         with or has expired, verifying will THROW an error — that's the whole point of the check.

// TODO 3: Call your verifyToken function below and print the payload it returns.
const run = async () => {
  // 👉 Paste a token printed by lab 03 here:
  const token = 'paste-a-token-from-lab-03-here';
  // 👉 Call your verifyToken function here and store what it returns:
  const payload = 'TODO: call your verifyToken function';

  console.log('Payload:', payload);
};

run();
