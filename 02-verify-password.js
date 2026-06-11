// 02-verify-password.js
// GOAL: check whether a plaintext password matches a stored bcrypt hash —
//   WITHOUT ever "decrypting" the hash (you can't: hashing is one-way). bcrypt re-hashes
//   the candidate password using the salt stored inside the hash, then compares.
//
// Run it:   pnpm verify
// Try this: paste a real hash from lab 01, check the right password (→ true),
//           then change the password to a wrong one and run again (→ false).

// TODO 1: Import everything this script needs to compare a password against a hash.

// TODO 2: Write a function called `verifyPassword` that takes a `password` and a `hash`,
//         checks whether the password matches the hash, and RETURNS the result (true or false).

// TODO 3: Call your verifyPassword function below and print what it returns.
const run = async () => {
  // 👉 Enter the password you want to check:
  const password = 'type-a-password-here';
  // 👉 Paste a hash printed by lab 01 here:
  const hash = 'paste-a-hash-from-lab-01-here';
  // 👉 Call your verifyPassword function here and store what it returns:
  const matches = 'TODO: call your verifyPassword function';

  console.log('Password    :', password);
  console.log('Matches hash:', matches);
};

run();
