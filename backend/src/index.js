import express from 'express';
import cors from 'cors';
import { config } from './config.js';
import authRoutes from './routes/auth.js';
import tenantRoutes from './routes/tenant.js';
import shopifyRoutes from './routes/shopify.js';
import insightsRoutes from './routes/insights.js';
import { initScheduler } from './scheduler.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.use('/api/auth', authRoutes);
app.use('/api/tenants', tenantRoutes);
app.use('/api/shopify', shopifyRoutes);
app.use('/api/insights', insightsRoutes);

initScheduler();

app.listen(config.port, () => {
  console.log(`Backend listening on port ${config.port}`);
});
