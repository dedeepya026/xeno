import express from 'express';
import { authMiddleware } from '../middleware/auth.js';
import { tenantMiddleware } from '../middleware/tenant.js';
import { syncShopifyData } from '../services/shopifyService.js';

const router = express.Router();

// Manual full sync
router.post('/sync', authMiddleware, tenantMiddleware, async (req, res) => {
  try {
    await syncShopifyData(req.tenant);
    res.json({ message: 'Sync started/completed' });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Sync failed' });
  }
});

// Order webhook (simplified)
router.post('/webhook/orders', async (req, res) => {
  // In production, verify HMAC, map shop domain to tenant, then upsert order.
  // Here we just send 200 OK.
  res.status(200).send('ok');
});

// Customer webhook (simplified)
router.post('/webhook/customers', async (req, res) => {
  res.status(200).send('ok');
});

export default router;
