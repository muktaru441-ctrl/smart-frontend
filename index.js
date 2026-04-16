const express = require('express');
const cors = require('cors'); // This is what you just installed!
const app = express();

app.use(cors()); // This tells the server to allow your live website to talk to it
app.use(express.json());

// Initialize Server and Database
async function startServer() {
  try {
    // Wait for SQLite to connect and build tables
    const db = await setupDatabase(); 
    
    // We will inject the 'db' into our routes later so they can read/write data
    app.locals.db = db;

  const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
  } catch (error) {
    console.error('Failed to start server:', error);
  }
}

startServer();
// Middleware
app.use(cors());
app.use(express.json());

// Import Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/professor', require('./routes/professor')); // <-- NEW
app.use('/api/student', require('./routes/student'));     // <-- NEW