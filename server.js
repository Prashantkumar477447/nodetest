const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

// Simple route
app.get("/", (req, res) => {
  res.send("<h1>Hello from Azure App Service 🚀</h1>");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

