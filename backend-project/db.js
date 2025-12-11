/** DATABASE CONFIGURATION FILE */

import mysql from 'mysql2';
import 'dotenv/config';

const pool = mysql.createPool({
    host: process.env.HOST,
    user: process.env.DB_USER,
    password: "",
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

const promisePool = pool.promise();
export default promisePool;