const express = require('express');
const app = express();
const port = 3000;

// Import routes
const mainRoutes = require('./routes/mainRoutes');

// Middleware for routes
app.use('/', mainRoutes);

// Start server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
