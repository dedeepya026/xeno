import React, { useEffect, useState } from 'react';
import api from '../api';

export default function TenantOnboarding({ onTenantCreated, onTenantSelected }) {
  const [form, setForm] = useState({
    name: '',
    shopDomain: '',
    shopifyAccessToken: '',
    currency: 'INR'
  });
  const [tenants, setTenants] = useState([]);

  const fetchTenants = async () => {
    const res = await api.get('/tenants');
    setTenants(res.data);
  };

  useEffect(() => {
    fetchTenants();
  }, []);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await api.post('/tenants', form);
    await fetchTenants();
    if (onTenantCreated) onTenantCreated(res.data);
  };

  return (
    <div>
      <h3>Onboard a Shopify Store</h3>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Store Name</label>
          <input name="name" value={form.name} onChange={handleChange} required />
        </div>
        <div>
          <label>Shop Domain</label>
          <input
            name="shopDomain"
            value={form.shopDomain}
            onChange={handleChange}
            placeholder="your-store.myshopify.com"
            required
          />
        </div>
        <div>
          <label>Shopify Access Token</label>
          <input
            name="shopifyAccessToken"
            value={form.shopifyAccessToken}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Currency</label>
          <input name="currency" value={form.currency} onChange={handleChange} />
        </div>
        <button type="submit" style={{ marginTop: 10 }}>Create Tenant</button>
      </form>

      <h4 style={{ marginTop: 20 }}>Your Tenants</h4>
      <ul>
        {tenants.map((t) => (
          <li key={t.id}>
            {t.name} ({t.shopDomain}){' '}
            {onTenantSelected && (
              <button onClick={() => onTenantSelected(t)} style={{ marginLeft: 5 }}>
                Use
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
