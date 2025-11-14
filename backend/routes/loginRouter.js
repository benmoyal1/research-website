import express from 'express';

// Create the router
const router = express.Router();

// Middleware to parse JSON bodies
router.use(express.json());

// API endpoint to compare username and password with env variables
router.post('/ilan', (req, res) => {
    const { username, password } = req.body;

    // Retrieve credentials from environment variables
    const envUsername = process.env.USERNAME;
    const envPassword = process.env.PASSWORD;

    // Check if the received username and password match the environment variables
    if (username === envUsername && password === envPassword) {
        return res.status(200).json({ message: 'Login successful' });
    } else {
        return res.status(401).json({ message: 'Invalid username or password' });
    }
});

export default router;
