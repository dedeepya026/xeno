import axios from 'axios';
import { prisma } from '../db.js';
import { config } from '../config.js';

function shopifyClient(tenant) {
  const baseURL = `https://${tenant.shopDomain}/admin/api/${config.shopifyApiVersion}`;
  return axios.create({
    baseURL,
    headers: {
      'X-Shopify-Access-Token': tenant.shopifyAccessToken,
      'Content-Type': 'application/json'
    }
  });
}

export async function syncShopifyData(tenant) {
  const client = shopifyClient(tenant);

  await Promise.all([
    syncCustomers(tenant, client),
    syncProducts(tenant, client),
    syncOrders(tenant, client)
  ]);
}

async function syncCustomers(tenant, client) {
  const res = await client.get('/customers.json', { params: { limit: 250 } });
  const customers = res.data.customers || [];

  for (const c of customers) {
    await prisma.customer.upsert({
      where: { shopifyId: String(c.id) },
      create: {
        tenantId: tenant.id,
        shopifyId: String(c.id),
        email: c.email,
        firstName: c.first_name,
        lastName: c.last_name,
        totalSpent: parseFloat(c.total_spent || '0')
      },
      update: {
        email: c.email,
        firstName: c.first_name,
        lastName: c.last_name,
        totalSpent: parseFloat(c.total_spent || '0')
      }
    });
  }
}

async function syncProducts(tenant, client) {
  const res = await client.get('/products.json', { params: { limit: 250 } });
  const products = res.data.products || [];

  for (const p of products) {
    const defaultPrice = p.variants?.[0]?.price || '0';
    await prisma.product.upsert({
      where: { shopifyId: String(p.id) },
      create: {
        tenantId: tenant.id,
        shopifyId: String(p.id),
        title: p.title,
        price: parseFloat(defaultPrice)
      },
      update: {
        title: p.title,
        price: parseFloat(defaultPrice)
      }
    });
  }
}

async function syncOrders(tenant, client) {
  const res = await client.get('/orders.json', {
    params: { limit: 250, status: 'any' }
  });
  const orders = res.data.orders || [];

  for (const o of orders) {
    let customerRecord = null;
    if (o.customer) {
      customerRecord = await prisma.customer.upsert({
        where: { shopifyId: String(o.customer.id) },
        create: {
          tenantId: tenant.id,
          shopifyId: String(o.customer.id),
          email: o.customer.email,
          firstName: o.customer.first_name,
          lastName: o.customer.last_name,
          totalSpent: parseFloat(o.customer.total_spent || o.total_price || '0')
        },
        update: {
          email: o.customer.email,
          firstName: o.customer.first_name,
          lastName: o.customer.last_name,
          totalSpent: parseFloat(o.customer.total_spent || o.total_price || '0')
        }
      });
    }

    const order = await prisma.order.upsert({
      where: { shopifyId: String(o.id) },
      create: {
        tenantId: tenant.id,
        shopifyId: String(o.id),
        customerId: customerRecord ? customerRecord.id : null,
        totalPrice: parseFloat(o.total_price || '0'),
        currency: o.currency || tenant.currency,
        createdAt: new Date(o.created_at)
      },
      update: {
        customerId: customerRecord ? customerRecord.id : null,
        totalPrice: parseFloat(o.total_price || '0'),
        currency: o.currency || tenant.currency,
        createdAt: new Date(o.created_at)
      }
    });

    await prisma.orderItem.deleteMany({ where: { orderId: order.id } });

    for (const line of o.line_items || []) {
      let productRecord = null;
      if (line.product_id) {
        productRecord = await prisma.product.upsert({
          where: { shopifyId: String(line.product_id) },
          create: {
            tenantId: tenant.id,
            shopifyId: String(line.product_id),
            title: line.name,
            price: parseFloat(line.price || '0')
          },
          update: {
            title: line.name,
            price: parseFloat(line.price || '0')
          }
        });
      }

      await prisma.orderItem.create({
        data: {
          orderId: order.id,
          productId: productRecord ? productRecord.id : null,
          quantity: line.quantity,
          price: parseFloat(line.price || '0')
        }
      });
    }
  }
}
