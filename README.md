# Xeno Shopify Multi-Tenant Data Ingestion & Insights Service

This project implements a multi-tenant Shopify Data Ingestion & Insights Service as per the Xeno FDE Internship Assignment – 2025.

## Tech Stack

- **Backend**: Node.js, Express.js, Prisma ORM, PostgreSQL
- **Frontend**: React (Vite), Chart.js
- **Auth**: JWT (email + password)
- **Multi-tenancy**: tenant_id column in all core data tables
- **Sync**: Webhooks + Scheduled sync (cron)

---

## Features

### Shopify Store Setup 
- You connect your own Shopify development stores to this service.
- Each store becomes a **tenant** in the system.

### Data Ingestion Service (Backend)

- Ingests:
  - Customers
  - Orders
  - Products
  - (Can be extended for custom events like cart abandonment)
- Multi-tenant:
  - Each record is tagged with `tenantId`.
  - Tenants are isolated logically in DB.
- Integrations:
  - REST endpoints to trigger a full sync.
  - Webhook endpoints to receive incremental updates from Shopify.
- Scheduler:
  - Periodic cron job to keep data in sync.

### Insights Dashboard (Frontend)

- Email-based login (per tenant user).
- Dashboard shows:
  - Total customers
  - Total orders
  - Total revenue
  - Orders by date (with date range filter)
  - Top 5 customers by spend
  - Example trend charts (order & revenue trends)
- Simple UI using React + Chart.js

---

## Architecture Overview

- **Frontend (React)** talks to **Backend (Express)** via REST APIs.
- **Backend** uses Prisma ORM to talk to a **PostgreSQL** database.
- **Tenants**:
  - Stored in `Tenant` table.
  - Shopify credentials & shop domain stored there.
- **Multi-tenant isolation**:
  - All business tables (`Customer`, `Product`, `Order`, `OrderItem`) include `tenantId`.
- **Shopify Integration**:
  - Backend uses the Shopify REST Admin API.
  - Uses saved `shopifyAccessToken` per tenant to pull data.


