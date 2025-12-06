import React, { useEffect, useState } from 'react';
import api from '../api';
import TenantOnboarding from '../components/TenantOnboarding';
import MetricsCards from '../components/MetricsCards';
import OrdersByDateChart from '../components/OrdersByDateChart';
import TopCustomersTable from '../components/TopCustomersTable';

function formatDate(d) {
  return d.toISOString().slice(0, 10);
}

export default function Dashboard({ selectedTenant, onTenantSelected }) {
  const [summary, setSummary] = useState(null);
  const [ordersByDate, setOrdersByDate] = useState([]);
  const [topCustomers, setTopCustomers] = useState([]);
  const [range, setRange] = useState(() => {
    const today = new Date();
    const last30 = new Date();
    last30.setDate(today.getDate() - 30);
    return { from: formatDate(last30), to: formatDate(today) };
  });

  useEffect(() => {
    if (selectedTenant) {
      fetchAll(selectedTenant.id);
    }
  }, [selectedTenant, range]);

  const fetchAll = async (tenantId) => {
    const tenantParam = `tenantId=${tenantId}`;
    const summaryRes = await api.get(`/insights/summary?${tenantParam}`);
    const ordersRes = await api.get(
      `/insights/orders-by-date?${tenantParam}&from=${range.from}&to=${range.to}`
    );
    const topRes = await api.get(`/insights/top-customers?${tenantParam}&limit=5`);

    setSummary(summaryRes.data);
    setOrdersByDate(ordersRes.data);
    setTopCustomers(topRes.data);
  };

  const handleDateChange = (e) => {
    setRange((r) => ({ ...r, [e.target.name]: e.target.value }));
  };

  const handleSync = async () => {
    if (!selectedTenant) return;
    await api.post(`/shopify/sync?tenantId=${selectedTenant.id}`);
    await fetchAll(selectedTenant.id);
  };

  return (
    <div>
      <TenantOnboarding onTenantSelected={onTenantSelected} />

      {!selectedTenant && <p>Select a tenant above to view dashboard.</p>}

      {selectedTenant && (
        <>
          <h3 style={{ marginTop: 20 }}>
            Dashboard - {selectedTenant.name} ({selectedTenant.shopDomain})
          </h3>

          <button onClick={handleSync} style={{ marginTop: 10 }}>
            Sync Now with Shopify
          </button>

          <MetricsCards summary={summary} />

          <div style={{ marginTop: 20 }}>
            <h4>Orders by Date</h4>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <label>
                From:
                <input
                  type="date"
                  name="from"
                  value={range.from}
                  onChange={handleDateChange}
                  style={{ marginLeft: 5 }}
                />
              </label>
              <label>
                To:
                <input
                  type="date"
                  name="to"
                  value={range.to}
                  onChange={handleDateChange}
                  style={{ marginLeft: 5 }}
                />
              </label>
            </div>
            <OrdersByDateChart data={ordersByDate} />
          </div>

          <div style={{ marginTop: 20 }}>
            <h4>Top 5 Customers by Spend</h4>
            <TopCustomersTable customers={topCustomers} />
          </div>
        </>
      )}
    </div>
  );
}
