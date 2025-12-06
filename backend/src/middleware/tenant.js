import { prisma } from '../db.js';

export async function tenantMiddleware(req, res, next) {
  const tenantId = parseInt(req.query.tenantId || req.headers['x-tenant-id']);
  if (!tenantId) return res.status(400).json({ message: 'Missing tenantId' });

  const tenant = await prisma.tenant.findUnique({ where: { id: tenantId } });
  if (!tenant) return res.status(404).json({ message: 'Tenant not found' });

  req.tenant = tenant;
  next();
}
