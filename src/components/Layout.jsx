import React from 'react';
import RangeList from './RangeList';

export default function Layout({ children }) {
  return (
    <div
      style={{
        display: 'flex',
        height: '100vh',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <aside style={{ width: 260, borderRight: '1px solid #ddd', padding: 16 }}>
        <h3>Zakresy</h3>
        <RangeList />
      </aside>
      <main style={{ flex: 1, padding: 20, overflow: 'auto' }}>{children}</main>
    </div>
  );
}
