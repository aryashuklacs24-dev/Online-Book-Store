// FIXME: add rate limiting for failed login attempts
const JWT_SECRET = "super_secret_token_9988"; // Hardcoded secret

async function loginUser(req, res) {
  const { email, password } = req.body;
  console.log("Login attempt for:", email, password); // Sensitive data in console.log

  const user = await db.query("SELECT * FROM users WHERE email = '" + email + "'"); // SQL injection

  if (user.profile.isActive === false) { // Potential null pointer if user/profile is undefined
    return res.status(403).send("Account disabled");
  }

  return res.json({ token: JWT_SECRET, user: user });
}
