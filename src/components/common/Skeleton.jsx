import React from 'react';

export function ProfileSkeleton() {
  return (
    <div className="profile-hero-card" style={{ marginBottom: '2rem' }}>
      <div className="profile-hero-main">
        <div className="profile-avatar-wrap">
          <div className="skeleton" style={{ width: '120px', height: '120px', borderRadius: 'var(--radius-xl)' }} />
        </div>
        <div className="profile-details" style={{ flex: 1 }}>
          <div className="skeleton" style={{ width: '220px', height: '32px', marginBottom: '8px' }} />
          <div className="skeleton" style={{ width: '130px', height: '18px', marginBottom: '16px' }} />
          <div className="skeleton" style={{ width: '100%', height: '18px', marginBottom: '8px' }} />
          <div className="skeleton" style={{ width: '80%', height: '18px', marginBottom: '20px' }} />

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px' }}>
            <div className="skeleton" style={{ height: '24px', width: '140px' }} />
            <div className="skeleton" style={{ height: '24px', width: '160px' }} />
            <div className="skeleton" style={{ height: '24px', width: '150px' }} />
            <div className="skeleton" style={{ height: '24px', width: '130px' }} />
          </div>
        </div>
      </div>
    </div>
  );
}

export function StatsSkeleton() {
  return (
    <div className="stats-section">
      <div className="stats-grid">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="stat-card" style={{ height: '100px' }}>
            <div className="skeleton" style={{ width: '60px', height: '14px', marginBottom: '12px' }} />
            <div className="skeleton" style={{ width: '80px', height: '28px' }} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function RepoSkeleton() {
  return (
    <div className="repos-grid">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="repo-card" style={{ height: '180px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
            <div className="skeleton" style={{ width: '140px', height: '22px' }} />
            <div className="skeleton" style={{ width: '50px', height: '18px' }} />
          </div>
          <div className="skeleton" style={{ width: '100%', height: '16px', marginBottom: '8px' }} />
          <div className="skeleton" style={{ width: '70%', height: '16px', marginBottom: '24px' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div className="skeleton" style={{ width: '80px', height: '16px' }} />
            <div className="skeleton" style={{ width: '100px', height: '16px' }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function InsightsSkeleton() {
  return (
    <div className="two-column-grid">
      <div className="dashboard-card" style={{ height: '220px' }}>
        <div className="skeleton" style={{ width: '160px', height: '22px', marginBottom: '20px' }} />
        <div className="skeleton" style={{ width: '100%', height: '10px', marginBottom: '24px' }} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
          <div className="skeleton" style={{ height: '20px' }} />
          <div className="skeleton" style={{ height: '20px' }} />
          <div className="skeleton" style={{ height: '20px' }} />
        </div>
      </div>
      <div className="dashboard-card" style={{ height: '220px' }}>
        <div className="skeleton" style={{ width: '180px', height: '22px', marginBottom: '20px' }} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
          <div className="skeleton" style={{ height: '80px' }} />
          <div className="skeleton" style={{ height: '80px' }} />
          <div className="skeleton" style={{ height: '80px' }} />
        </div>
      </div>
    </div>
  );
}
