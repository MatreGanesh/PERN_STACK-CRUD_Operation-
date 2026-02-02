const Pool = require('pg').Pool;
const dotenv = require('dotenv');
dotenv.config()

// user: "postgres",
const pool = new Pool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT), // IMPORTANT
    ssl: false
});
// database: "perntodo"

pool.on("connect", () => {
    console.log(`Connect to the database! ${process.env.DB_PORT}`)
})
pool.on("error", (err) => {
    console.error(`Unexpected error on idel client! ${err}`);
    // process.exit(-1)
})

module.exports = pool;