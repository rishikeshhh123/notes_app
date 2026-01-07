const mysql = require('mysql2');

const db = mysql.createConnection({
  host: '127.0.0.1',
  port: 3306,          
  user: 'root',
  password: 'project123',
  database: 'notes'
});

db.connect((err) => {
  if (err) {
    console.error('MySQL connection failed:', err.message);
    return;
  }
  console.log('MySQL connected');
});

module.exports = db;
