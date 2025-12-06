import React from 'react';

export default function TopCustomersTable({ customers }) {
  if (!customers || customers.length === 0) return <p>No customer data.</p>;

  return (
    <table style={{ marginTop: 20, borderCollapse: 'collapse', width: '100%' }}>
      <thead>
        <tr>
          <th style={{ borderBottom: '1px solid #ddd', textAlign: 'left' }}>Name</th>
          <th style={{ borderBottom: '1px solid #ddd', textAlign: 'left' }}>Email</th>
          <th style={{ borderBottom: '1px solid #ddd', textAlign: 'right' }}>Total Spent</th>
        </tr>
      </thead>
      <tbody>
        {customers.map((c) => (
          <tr key={c.id}>
            <td style={{ borderBottom: '1px solid #eee' }}>
              {(c.firstName || '') + ' ' + (c.lastName || '')}
            </td>
            <td style={{ borderBottom: '1px solid #eee' }}>{c.email}</td>
            <td style={{ borderBottom: '1px solid #eee', textAlign: 'right' }}>
              {c.total_spent?.toFixed ? c.total_spent.toFixed(2) : c.total_spent}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
