const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',      // your MySQL username
  password: 'srikanthsri',      // your MySQL password
  database: 'mydb'   // your database name
});

db.connect(err => {
  if (err) {
    console.log('Database connection failed:', err);
  } else {
    console.log('Connected to MySQL database');
  }
});

// Sample route
app.get('/', (req, res) => {
  res.send('Server is running...');
});

// Example: fetch all users
app.get('/users', (req, res) => {
  const q = 'SELECT * FROM users';
  db.query(q, (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
});

// Example: insert a new user
app.post('/users', (req, res) => {
  const { name, email } = req.body;
  const q = 'INSERT INTO users (name, email) VALUES (?, ?)';
  db.query(q, [name, email], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'User added successfully', id: result.insertId });
  });
});

// Example: delete a user
app.delete('/users/:id', (req, res) => {
  const { id } = req.params;
  const q = 'DELETE FROM users WHERE id = ?';
  db.query(q, [id], (err, result) => {
    if (err) return res.status(500).json(err);
    if (result.affectedRows === 0) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'User deleted successfully' });
  });
});


// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
