'use client';

import { useState } from 'react';

const DOMAIN_MAP: Record<string, string> = {
  abb: 'abb.com',
  teleperformance: 'teleperformance.com',
  visa: 'visa.com',
  cornerstone: 'cornerstoneondemand.com',
  stryker: 'stryker.com',
  genpact: 'genpact.com',
  yash: 'yash.com',
  razorpay: 'razorpay.com',
  tcs: 'tcs.com',
  infosys: 'infosys.com',
  wipro: 'wipro.com',
  accenture: 'accenture.com',
  cognizant: 'cognizant.com',
  capgemini: 'capgemini.com',
  amazon: 'amazon.com',
  google: 'google.com',
  microsoft: 'microsoft.com',
  ibm: 'ibm.com',
};

export function CompanyLogo({ company, color }: { company: string; color: string }) {
  const [failed, setFailed] = useState(false);
  const key = company.toLowerCase().replace(/[^a-z0-9]/g, '');
  const domain = DOMAIN_MAP[key] || `${key}.com`;

  if (failed) {
    return (
      <span
        style={{
          width: 30,
          height: 30,
          borderRadius: 6,
          background: 'rgba(255,255,255,0.2)',
          color: '#fff',
          display: 'grid',
          placeItems: 'center',
          fontWeight: 800,
          fontSize: 12,
        }}
      >
        {company.slice(0, 2).toUpperCase()}
      </span>
    );
  }

  return (
    <img
      src={`https://www.google.com/s2/favicons?domain=${domain}&sz=128`}
      alt={`${company} logo`}
      width={30}
      height={30}
      onError={() => setFailed(true)}
      style={{
        width: 30,
        height: 30,
        borderRadius: 6,
        background: '#fff',
        padding: 3,
        objectFit: 'contain',
        border: `1px solid ${color}`,
      }}
    />
  );
}
