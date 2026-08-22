import React from 'react';
import Skeleton from './Skeleton.jsx';
import Card from './Card.jsx';

// 1. CARD SKELETON
export const CardSkeleton = () => (
  <Card style={{ padding: '0', overflow: 'hidden' }}>
    <Skeleton height="180px" style={{ borderRadius: '0' }} />
    <div style={{ padding: 'var(--gt-space-4)' }}>
      <Skeleton width="40%" height="16px" style={{ marginBottom: '8px' }} />
      <Skeleton width="80%" height="24px" style={{ marginBottom: '12px' }} />
      <Skeleton width="90%" height="14px" style={{ marginBottom: '6px' }} />
      <Skeleton width="60%" height="14px" />
    </div>
  </Card>
);

// 2. LIST SKELETON
export const ListSkeleton = ({ items = 3 }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gt-space-3)', width: '100%' }}>
    {Array.from({ length: items }).map((_, idx) => (
      <div key={idx} style={{ display: 'flex', gap: 'var(--gt-space-3)', alignItems: 'center', padding: 'var(--gt-space-3)', border: 'var(--gt-border)', borderRadius: 'var(--gt-radius-md)', backgroundColor: 'var(--gt-color-surface)' }}>
        <Skeleton width="48px" height="48px" circle />
        <div style={{ flexGrow: 1 }}>
          <Skeleton width="30%" height="16px" style={{ marginBottom: '6px' }} />
          <Skeleton width="60%" height="12px" />
        </div>
        <Skeleton width="60px" height="32px" />
      </div>
    ))}
  </div>
);

// 3. ITINERARY SKELETON
export const ItinerarySkeleton = () => (
  <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
    {Array.from({ length: 3 }).map((_, idx) => (
      <div key={idx} className="gt-itinerary-skeleton-line" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gt-space-3)', paddingBottom: 'var(--gt-space-8)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--gt-space-3)' }}>
          <Skeleton width="24px" height="24px" circle />
          <Skeleton width="150px" height="20px" />
        </div>
        <div style={{ paddingLeft: 'var(--gt-space-6)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', gap: 'var(--gt-space-3)', alignItems: 'center' }}>
            <Skeleton width="16px" height="16px" circle />
            <Skeleton width="200px" height="14px" />
          </div>
          <div style={{ display: 'flex', gap: 'var(--gt-space-3)', alignItems: 'center' }}>
            <Skeleton width="16px" height="16px" circle />
            <Skeleton width="180px" height="14px" />
          </div>
        </div>
      </div>
    ))}
  </div>
);

// 4. DASHBOARD SKELETON
export const DashboardSkeleton = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gt-space-6)', width: '100%' }}>
    {/* Highlight Stat Row */}
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--gt-space-4)' }}>
      {Array.from({ length: 3 }).map((_, idx) => (
        <Card key={idx} style={{ padding: 'var(--gt-space-4)' }}>
          <Skeleton width="40%" height="12px" style={{ marginBottom: '8px' }} />
          <Skeleton width="60%" height="32px" />
        </Card>
      ))}
    </div>
    
    {/* Body Layout Grid */}
    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--gt-space-6)' }}>
      <div>
        <Skeleton width="120px" height="20px" style={{ marginBottom: '16px' }} />
        <ListSkeleton items={2} />
      </div>
      <div>
        <Skeleton width="100px" height="20px" style={{ marginBottom: '16px' }} />
        <Card style={{ padding: 'var(--gt-space-4)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <Skeleton width="100%" height="40px" />
          <Skeleton width="100%" height="40px" />
          <Skeleton width="100%" height="40px" />
        </Card>
      </div>
    </div>
  </div>
);

// 5. PROFILE SKELETON
export const ProfileSkeleton = () => (
  <Card style={{ padding: 'var(--gt-space-6)', width: '100%', maxWidth: '500px' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--gt-space-4)', marginBottom: '24px' }}>
      <Skeleton width="64px" height="64px" circle />
      <div style={{ flexGrow: 1 }}>
        <Skeleton width="40%" height="18px" style={{ marginBottom: '8px' }} />
        <Skeleton width="25%" height="14px" />
      </div>
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div>
        <Skeleton width="80px" height="12px" style={{ marginBottom: '8px' }} />
        <Skeleton width="100%" height="40px" />
      </div>
      <div>
        <Skeleton width="80px" height="12px" style={{ marginBottom: '8px' }} />
        <Skeleton width="100%" height="40px" />
      </div>
      <div>
        <Skeleton width="100px" height="12px" style={{ marginBottom: '8px' }} />
        <Skeleton width="100%" height="40px" />
      </div>
      <Skeleton width="120px" height="40px" style={{ alignSelf: 'flex-start', marginTop: '8px' }} />
    </div>
  </Card>
);

// 6. CHART SKELETON
export const ChartSkeleton = () => (
  <Card style={{ padding: 'var(--gt-space-5)', width: '100%', height: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
      <Skeleton width="140px" height="18px" />
      <Skeleton width="80px" height="14px" />
    </div>
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '12px', height: '180px', padding: '0 8px', borderBottom: '1px solid var(--gt-color-border)' }}>
      <Skeleton width="100%" height="60%" style={{ borderRadius: '4px 4px 0 0' }} />
      <Skeleton width="100%" height="40%" style={{ borderRadius: '4px 4px 0 0' }} />
      <Skeleton width="100%" height="90%" style={{ borderRadius: '4px 4px 0 0' }} />
      <Skeleton width="100%" height="70%" style={{ borderRadius: '4px 4px 0 0' }} />
      <Skeleton width="100%" height="50%" style={{ borderRadius: '4px 4px 0 0' }} />
    </div>
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 8px 0 8px' }}>
      <Skeleton width="30px" height="12px" />
      <Skeleton width="30px" height="12px" />
      <Skeleton width="30px" height="12px" />
      <Skeleton width="30px" height="12px" />
      <Skeleton width="30px" height="12px" />
    </div>
  </Card>
);

// 7. SEARCH RESULTS SKELETON
export const SearchResultsSkeleton = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gt-space-5)', width: '100%' }}>
    <div style={{ display: 'flex', gap: '10px' }}>
      <Skeleton width="100%" height="40px" />
      <Skeleton width="100px" height="40px" />
    </div>
    <div className="gt-showcase-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 'var(--gt-space-4)' }}>
      <CardSkeleton />
      <CardSkeleton />
      <CardSkeleton />
    </div>
  </div>
);
