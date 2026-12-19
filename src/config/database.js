const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    allowPublicKeyRetrieval: true,
    database: process.env.MYSQL_DATABASE,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

async function testConnection() {
    try {
        const connection = await pool.getConnection();
        console.log('MySQL database connected successfully!');
        connection.release();
    } catch (error) {
        console.error('MySQL connection failed:', error.message);
        throw error;
    }
}

module.exports = {
    pool,
    testConnection
};
