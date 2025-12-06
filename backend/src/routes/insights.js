import express from 'express';
import { authMiddleware } from '../middleware/auth.js';
import { tenantMiddleware } from '../middleware/tenant.js';
import { getSummary, getOrdersByDate, getTopCustomers } from '../services/insightsService.js';

const router = express.Router();

router.get('/summary', authMiddleware, tenantMiddleware, async (req, res) => {
  try {
    const data = await getSummary(req.tenant.id);
    res.json(data);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Error fetching summary' });
  }
});

router.get('/orders-by-date', authMiddleware, tenantMiddleware, async (req, res) => {
  try {
    const { from, to } = req.query;
    if (!from || !to) return res.status(400).json({ message: 'from and to required' });

    const rows = await getOrdersByDate(req.tenant.id, from, to);
    res.json(rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Error fetching orders by date' });
  }
});

router.get('/top-customers', authMiddleware, tenantMiddleware, async (req, res) => {
  try {
    const limit = parseInt(req.query.limit || '5');
    const customers = await getTopCustomers(req.tenant.id, limit);
    res.json(customers);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Error fetching top customers' });
  }
});

export default router;
