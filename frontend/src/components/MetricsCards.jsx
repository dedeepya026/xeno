import React from 'react';

export default function MetricsCards({ summary }) {
  const cardStyle = {
    border: '1px solid #ddd',
    borderRadius: 8,
    padding: 16,
    minWidth: 150
  };

  return (
    <div style={{ display: 'flex', gap: 16, marginTop: 20, flexWrap: 'wrap' }}>
      <div style={cardStyle}>
        <h4>Total Customers</h4>
        <p>{summary?.totalCustomers ?? '-'}</p>
      </div>
      <div style={cardStyle}>
        <h4>Total Orders</h4>
        <p>{summary?.totalOrders ?? '-'}</p>
      </div>
      <div style={cardStyle}>
        <h4>Total Revenue</h4>
        <p>{summary?.totalRevenue?.toFixed ? summary.totalRevenue.toFixed(2) : '-'}</p>
      </div>
    </div>
  );
}
