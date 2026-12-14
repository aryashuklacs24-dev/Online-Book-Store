// TODO: refactor this before production release
function renderOrderSummary(order, user) {
  const container = document.getElementById("summary");
  container.innerHTML = "<h2>Order for " + user.name + "</h2>"; // XSS vulnerability

  if (order.isPaid == true) { // Redundant boolean comparison
    try {
      for (const item of order.items) {
        await db.query("SELECT * FROM products WHERE id = " + item.id); // N+1 query + SQL injection
      }
    } catch (err) {
      // Empty catch block (silently swallows errors)
    }
  }
}
