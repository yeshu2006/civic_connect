import React from 'react';

export function SkeletonBox({ width = '100%', height = 16, borderRadius = 6, style = {} }) {
  return (
    <div
      className="skeleton"
      style={{
        width,
        height,
        borderRadius,
        ...style
      }}
      aria-hidden="true"
    />
  );
}

export function StatCardSkeleton() {
  return (
    <div className="stat-card" aria-hidden="true">
      <div className="stat-top">
        <SkeletonBox width="60%" height={12} />
        <SkeletonBox width={32} height={32} borderRadius={6} />
      </div>
      <SkeletonBox width="45%" height={28} style={{ marginTop: 4 }} />
      <SkeletonBox width="75%" height={11} style={{ marginTop: 2 }} />
    </div>
  );
}

export function IssueCardSkeleton() {
  return (
    <div className="card" style={{ padding: 0, overflow: 'hidden', height: '100%' }} aria-hidden="true">
      <SkeletonBox width="100%" height={160} borderRadius={0} />
      <div style={{ padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <SkeletonBox width="38%" height={12} />
        <SkeletonBox width="90%" height={16} />
        <SkeletonBox width="72%" height={12} />
        <SkeletonBox width="55%" height={11} />
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: 12,
            marginTop: 6,
            borderTop: '1px solid var(--border-light)'
          }}
        >
          <SkeletonBox width="28%" height={12} />
          <SkeletonBox width="24%" height={26} borderRadius={6} />
        </div>
      </div>
    </div>
  );
}

export function IssuesGridSkeleton({ count = 8 }) {
  return (
    <div className="grid-4" style={{ marginBottom: 24 }}>
      {Array.from({ length: count }).map((_, idx) => (
        <IssueCardSkeleton key={idx} />
      ))}
    </div>
  );
}

export function DashboardSkeleton() {
  return (
    <div className="page-container" role="status" aria-label="Loading dashboard">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 14 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <SkeletonBox width={260} height={28} />
          <SkeletonBox width={340} height={14} />
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <SkeletonBox width={140} height={34} borderRadius={6} />
          <SkeletonBox width={140} height={34} borderRadius={6} />
        </div>
      </div>

      <div className="grid-5" style={{ marginBottom: 24 }}>
        {Array.from({ length: 5 }).map((_, idx) => (
          <StatCardSkeleton key={idx} />
        ))}
      </div>

      <div className="grid-2" style={{ marginBottom: 24 }}>
        <div className="card">
          <SkeletonBox width="55%" height={16} style={{ marginBottom: 8 }} />
          <SkeletonBox width="70%" height={12} style={{ marginBottom: 20 }} />
          <SkeletonBox width="100%" height={150} borderRadius={8} />
        </div>
        <div className="card">
          <SkeletonBox width="55%" height={16} style={{ marginBottom: 8 }} />
          <SkeletonBox width="70%" height={12} style={{ marginBottom: 20 }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {Array.from({ length: 5 }).map((_, idx) => (
              <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <SkeletonBox width="35%" height={12} />
                  <SkeletonBox width="25%" height={12} />
                </div>
                <SkeletonBox width="100%" height={6} borderRadius={3} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <IssuesGridSkeleton count={4} />
    </div>
  );
}

export function TableSkeleton({ rows = 6, cols = 5 }) {
  return (
    <div className="table-container" role="status" aria-label="Loading table data">
      <table className="table">
        <thead>
          <tr>
            {Array.from({ length: cols }).map((_, idx) => (
              <th key={idx}>
                <SkeletonBox width="70%" height={11} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }).map((_, rIdx) => (
            <tr key={rIdx}>
              {Array.from({ length: cols }).map((_, cIdx) => (
                <td key={cIdx}>
                  <SkeletonBox width={cIdx === 0 ? '80%' : '55%'} height={14} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function PageLoader({ label = 'Loading view...' }) {
  return (
    <div
      style={{
        minHeight: '55vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        color: 'var(--text-secondary)',
        fontSize: '13.5px'
      }}
      role="status"
    >
      <div className="spinner" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
