import React from 'react';
import { Link } from 'react-router-dom';
import { ranges } from '../data/indeks';

export default function RangeList() {
  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {ranges.map((r) => (
        <li key={r.id} style={{ marginBottom: 8 }}>
          <Link to={`/range/${encodeURIComponent(r.id)}`}>{r.name}</Link>
        </li>
      ))}
      <li style={{ marginTop: 12 }}>
        <Link to="/range/all">Wszystkie</Link>
      </li>
    </ul>
  );
}
