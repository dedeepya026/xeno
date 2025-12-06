import React from 'react';
import TenantOnboarding from '../components/TenantOnboarding';

export default function Onboard({ onTenantSelected }) {
  return (
    <div>
      <TenantOnboarding onTenantSelected={onTenantSelected} />
    </div>
  );
}
