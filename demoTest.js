const apiKey = "sk-1234567890secret"; // Hardcoded secret
function getUser(id) {
  const query = "SELECT * FROM users WHERE id = " + id; // SQL injection
  console.log(query); // Console log left in
  return query;
}
