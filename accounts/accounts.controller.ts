import express from 'express';

const router = express.Router();

// Health check / sample endpoint
router.get('/', (req, res) => {
    res.json({ message: 'Accounts endpoint is working' });
});

router.get('/ping', (req, res) => {
    res.json({ message: 'pong' });
});

export default router;
