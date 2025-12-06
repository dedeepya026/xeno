import { prisma } from '../db.js';

export async function getSummary(tenantId) {
  const [customers, ordersAgg] = await Promise.all([
    prisma.customer.count({ where: { tenantId } }),
    prisma.order.aggregate({
      _count: { id: true },
      _sum: { totalPrice: true }
    })
  ]);

  return {
    totalCustomers: customers,
    totalOrders: ordersAgg._count.id || 0,
    totalRevenue: ordersAgg._sum.totalPrice || 0
  };
}

export async function getOrdersByDate(tenantId, from, to) {
  const orders = await prisma.$queryRaw`
    SELECT DATE("createdAt") as date, COUNT(*)::int as order_count,
           SUM("totalPrice")::float as revenue
    FROM "Order"
    WHERE "tenantId" = ${tenantId}
      AND "createdAt" BETWEEN ${new Date(from)} AND ${new Date(to)}
    GROUP BY DATE("createdAt")
    ORDER BY DATE("createdAt");
  `;
  return orders;
}

export async function getTopCustomers(tenantId, limit = 5) {
  const rows = await prisma.$queryRaw`
    SELECT c.id, c."firstName", c."lastName", c.email,
           SUM(o."totalPrice")::float as total_spent
    FROM "Customer" c
    JOIN "Order" o ON o."customerId" = c.id
    WHERE c."tenantId" = ${tenantId}
    GROUP BY c.id
    ORDER BY total_spent DESC
    LIMIT ${limit};
  `;
  return rows;
}
