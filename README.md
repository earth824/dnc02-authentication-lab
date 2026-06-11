# Auth Lab — Pure Node.js (bcrypt + JWT)

A hands-on lab on the **building blocks of authentication**: how to safely store a password
(with **bcrypt**) and how to issue and check an access token (with **JWT**).

There's no web framework and no HTTP server here on purpose — just plain JavaScript scripts you
run from the terminal. Once you understand these pieces, they'll make sense when we hide them
behind Express later.

## A few concepts before you start

- **Hashing ≠ encryption.** Encryption is reversible (you can decrypt). A password hash is
  **one-way** — you can't get the password back. To check a login, you hash the attempt and
  compare. bcrypt also adds a random **salt** so identical passwords produce different hashes, and
  a **cost factor** that makes each hash deliberately slow (to resist brute-force).
- **A JWT is just three base64url chunks** joined by dots: `header.payload.signature`. The
  signature proves the token was made by someone who knows the secret and hasn't been changed.
  **The payload is only signed, not encrypted** — decode it and you can read every field. So never
  put passwords or secrets in it.
- **Authentication vs authorization.** Logging in (proving who you are) gets you a token.
  Authorization is checking that token on each later request to decide if you're allowed in.

## Exercises

Each script has three TODOs: **(1)** write the imports, **(2)** write a small function, and
**(3)** call that function and print the result. Look for the 👉 markers for the values to fill in
— no command-line arguments needed. Run each step with its pnpm script (nodemon re-runs it
automatically every time you save):

| Step | File                    | Run                 |
| ---- | ----------------------- | ------------------- |
| 01   | `01-hash-password.js`   | `pnpm hash`         |
| 02   | `02-verify-password.js` | `pnpm verify`       |
| 03   | `03-sign-token.js`      | `pnpm sign`         |
| 04   | `04-verify-token.js`    | `pnpm verify-token` |

### Step 01 — Hash a password

Turn a plaintext password into a bcrypt hash, then print it. **Run it twice** and notice the hash
changes every time — that's the salt. Expected output is a 60-character string starting `$2b$10$...`.

### Step 02 — Verify a password

Check whether a password matches a hash. Paste a hash from step 01, check the matching password →
`true`; change to a wrong password and re-run → `false`.

### Step 03 — Sign a token

Create a signed token that carries the user id (as the `sub` claim) and email, and that expires.
Expected: a long `eyJ...` string. Paste it into <https://jwt.io> and read the payload — `sub`,
`email`, `iat`, and `exp` are all right there in plain sight.

### Step 04 — Verify a token

Verify a token and read back its payload. Paste a token from step 03 → it prints the decoded
payload, e.g. `{ sub: ..., email: ..., iat: ..., exp: ... }`. Now **change one character** of the
token and re-run → verification throws `JsonWebTokenError: invalid signature`.

## Stretch challenges

- **Decode a token by hand.** Without any library, split a token on `.` and run
  `Buffer.from(part, "base64url").toString()` on the first two parts. Prove to yourself the payload
  is readable by anyone.
- **Watch a token expire.** Set `TOKEN_TTL` in `config.js` to `"2s"`, sign a token, wait a few
  seconds, then verify it → `TokenExpiredError`.

## Security takeaways

- Never store or log plaintext passwords — only the hash.
- Never commit `JWT_SECRET`; in real apps load it from an environment variable.
- Never trust a token you haven't verified, and remember the payload is **readable** — no secrets
  in it.
- A higher bcrypt cost factor is safer but slower; pick a value that's comfortably slow for an
  attacker but fast enough for your login.

## Notes

- Each script is standalone and runs in its own process — that's why you copy a hash (step 02) or a
  token (step 04) from the previous step's output and paste it in.
- bcrypt is a native module and pnpm blocks its build script by default for safety. After
  installing, run `pnpm approve-builds` and approve **bcrypt** so it compiles — otherwise
  `import bcrypt` will fail.
