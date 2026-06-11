// 01-hash-password.js
// GOAL: turn a plaintext password into a bcrypt hash — the only form you should ever store.
//
// Run it:   pnpm hash
// Try this: run it twice. The hash is DIFFERENT each time, even for the same password.
//           That's the random "salt" bcrypt mixes in, so two users with the same password
//           don't get the same hash.

// TODO 1: Import everything this script needs to hash a password.
//         (One of them — the bcrypt rounds value — lives in the config file.)

// TODO 2: Write a function called `hashPassword` that takes a `password` parameter,
//         hashes it with bcrypt and RETURNS the hash.
//         A bcrypt hash looks like: $2b$10$.... (60 characters; cost factor + salt are baked in).

// TODO 3: Call your hashPassword function below with a password of your choice and print what it returns.
const run = async () => {
  // 👉 Enter your own password to hash:
  const password = 'type-your-password-here';
  // 👉 Call your hashPassword function here and store what it returns:
  const hash = 'TODO: call your hashPassword function';

  console.log('Password :', password);
  console.log('Hash     :', hash);
};

run();
