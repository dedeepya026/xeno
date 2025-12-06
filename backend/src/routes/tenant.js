import express from 'express';
import { prisma } from '../db.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Create tenant (onboard store)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { name, shopDomain, shopifyAccessToken, currency } = req.body;
    if (!name || !shopDomain || !shopifyAccessToken) {
      return res.status(400).json({ message: 'Missing fields' });
    }

    const tenant = await prisma.tenant.create({
      data: {
        name,
        shopDomain,
        shopifyAccessToken,
        currency: currency || 'USD',
        ownerId: req.user.id
      }
    });

    res.json(tenant);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Server error' });
  }
});

// List tenants for logged in user
router.get('/', authMiddleware, async (req, res) => {
  try {
    const tenants = await prisma.tenant.findMany({
      where: { ownerId: req.user.id }
    });
    res.json(tenants);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
