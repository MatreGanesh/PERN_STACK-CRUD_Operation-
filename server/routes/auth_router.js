const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../db/db_auth');
const { protect } = require('../middleware/auth');

const router = express.Router();

const cookiesOpetions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'Strict',
    maxAge: 30 * 24 * 60 * 60 * 1000 //30 days
}

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d'
    })
}

//Register
router.post('/register', async (req, res) => {

    console.log(req.body);

    const { name, email, password } = req.body;
    // console.log(name, email, password)

    if (!name || !email || !password) {
        return res.status(400).json({ message: 'Please provide all required fields' })
    }

    const userExits = await pool.query('SELECT * FROM users WHERE email = $1', [email])

    if (userExits.rows.length > 0) {
        return res.status(400).json({ message: 'User already exists' })
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // const newUser = await pool.query(
    //     'INSERT INTO users (name, email, password) VALUES ($1 $2 $3) RETURNING id, name, email',
    //     [name, email, hashedPassword]
    // )

    const newUser = await pool.query(
        'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email',
        [name, email, hashedPassword]
    );


    const token = generateToken(newUser.rows[0].id);

    res.cookie('token', token, cookiesOpetions);

    return res.status(201).json({ user: newUser.rows[0] });
})

//Login
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const user = await pool.query('SELECT * FROM users WHERE email = $1', [email]);

    if (user.rows.length === 0) {
        return res.status(400).json({ message: 'Invalid Credentials' });
    }

    const userData = user.rows[0];

    const isMatch = await bcrypt.compare(password, userData.password)

    if (!isMatch) {
        return res.status(400).json({ message: 'Invalid Credentials' });
    }

    const token = generateToken(userData.id);

    res.cookie('token', token, cookiesOpetions);

    res.json({
        user: {
            id: userData.id,
            name: userData.name,
            email: userData.email
        }
    });
})

// Me
router.get("/me", protect, async (req, res) => {
    res.json(req.user);
    // return info of the logged in user from protect middleware
});

//Logout
router.post('/logout', (req, res) => {
    res.cookie('token', '', { ...cookiesOpetions, maxAge: 1 })
    res.json({ message: 'Logged out successfully' })
})


module.exports = router;