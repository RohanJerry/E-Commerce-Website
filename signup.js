const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(bodyParser.json());
app.use(cors());

const con = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "akrjdatabase" // Database name
});

// Connect to the database
con.connect(function(err) {
    if (err) {
        console.error("Database connection failed:", err);
        return;
    }
    console.log("Connected to the database!");
});

// Registration endpoint
app.post('/register', (req, res) => {
    const { firstname, lastname, email, mobile, password } = req.body;

    // Check if all necessary fields are provided
    if (!firstname || !lastname || !email || !mobile || !password) {
        return res.status(400).json({ success: false, message: "Missing required fields" });
    }

    // Log the incoming data
    console.log("Incoming Data:", { firstname, lastname, email, mobile, password });

    const sql = "INSERT INTO Registration_Table (firstname, lastname, email, mobile, password) VALUES (?, ?, ?, ?, ?)";
    const values = [firstname, lastname, email, mobile, password]; // No hashing applied

    // Log the SQL query and values before executing
    console.log("SQL Query:", sql);
    console.log("SQL Values:", values);

    con.query(sql, values, (err, result) => {
        if (err) {
            console.error("SQL Error:", err);
            return res.status(500).json({ success: false, message: "SQL Error occurred." });
        }
        res.json({ success: true });
    });
});

// Endpoint to fetch all registrations (optional)
app.get('/registrations', (req, res) => {
    con.query("SELECT * FROM Registration_Table", (err, result) => {
        if (err) {
            console.error("SQL Error:", err);
            return res.status(500).json({ success: false, message: "SQL Error occurred." });
        }
        res.json(result);
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
