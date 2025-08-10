const express = require('express');
const mysql = require('mysql2');
const bcrypt = require('bcrypt');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME
});

db.connect(err => {
    if (err) {
        console.error('❌ Database connection failed:', err.message);
    } else {
        console.log('✅ Connected to MySQL');
    }
});

app.post('/api/auth/signup', (req, res) => {
    const { email, password } = req.body;

    bcrypt.hash(password, 10, (err, hash) => {
        if (err) return res.status(500).json({ error: 'Server error' });

        db.query(
            'INSERT INTO users (email, password) VALUES (?, ?)',
            [email, hash],
            (error) => {
                if (error) return res.status(500).json({ error });
                res.status(201).json({ message: 'User registered successfully' });
            }
        );
    });
});

app.listen(5000, () => console.log('Server running on port 5000'));
