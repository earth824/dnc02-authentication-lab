// 03-sign-token.js
// GOAL: create a signed JWT access token that identifies a user (by id + email).
//
// Run it:   pnpm sign
//
// A JWT looks like:  xxxxx.yyyyy.zzzzz   =   header . payload . signature   (base64url).
// The payload is only SIGNED, not encrypted — anyone can read it. So NEVER put secrets
// or passwords in a token payload.
// Try this: sign a token, copy it, and paste it at https://jwt.io to see the three parts.

// TODO 1: Import everything this script needs to sign a token.
//         (Two of them — the JWT secret and the token lifetime — live in the config file.)

// TODO 2: Write a function called `signToken` that takes a user's `id` and `email`, creates a
//         signed token that identifies that user, and RETURNS the token. Include three things:
//           - who the token is about: the user id, as the "sub" (subject) claim
//           - the user's email (as another claim)
//           - when it expires: use the token lifetime from the config

// TODO 3: Call your signToken function below and print what it returns.
const run = async () => {
  // 👉 Enter the user's id:
  const id = 'type-a-user-id-here';
  // 👉 Enter the user's email:
  const email = 'type-an-email-here';
  // 👉 Call your signToken function here and store what it returns:
  const token = 'TODO: call your signToken function';

  console.log(`Access token for "${email}" (id: ${id}):`);
  console.log(token);
  console.log(
    '\nTip: paste it at https://jwt.io to inspect the header/payload/signature.'
  );
};

run();
