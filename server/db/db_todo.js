const { Pool } = require('pg');
const dotenv = require('dotenv');
dotenv.config();

const todoPool = new Pool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME_TODO, // separate .env var
    port: Number(process.env.DB_PORT),
    ssl: false
});

module.exports = todoPool;
