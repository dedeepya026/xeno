import cron from 'node-cron';
import { prisma } from './db.js';
import { syncShopifyData } from './services/shopifyService.js';

export function initScheduler() {
  // Every hour: sync all tenants (simple demo)
  cron.schedule('0 * * * *', async () => {
    console.log('[Scheduler] Running hourly sync for all tenants...');
    const tenants = await prisma.tenant.findMany();
    for (const tenant of tenants) {
      try {
        await syncShopifyData(tenant);
        console.log(`[Scheduler] Synced tenant ${tenant.id} (${tenant.name})`);
      } catch (e) {
        console.error(`[Scheduler] Failed to sync tenant ${tenant.id}`, e);
      }
    }
  });
}
