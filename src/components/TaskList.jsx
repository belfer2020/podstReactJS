import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { tasks } from '../data/indeks';
import { useProgress } from '../context/ProgressContext';

export default function TaskList() {
  const { rangeId } = useParams();
  const { isDone } = useProgress();
  const [q, setQ] = useState('');

  const filtered = useMemo(() => {
    let list = tasks;
    if (rangeId && rangeId !== 'all') {
      list = list.filter(
        (t) =>
          (t.range || 'Operatorzy i podstawy')
            .toLowerCase()
            .replace(/\s+/g, '-') === rangeId
      );
    }
    if (q.trim()) {
      const qq = q.toLowerCase();
      list = list.filter(
        (t) =>
          t.tytul.toLowerCase().includes(qq) ||
          t.opis.toLowerCase().includes(qq)
      );
    }
    return list;
  }, [rangeId, q]);

  return (
    <div>
      <div style={{ marginBottom: 12 }}>
        <input
          placeholder="Szukaj..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {filtered.map((t) => (
          <li
            key={t.id}
            style={{
              padding: 8,
              borderBottom: '1px solid #eee',
              display: 'flex',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <Link
                to={`/task/${encodeURIComponent(t.id)}`}
                style={{ fontWeight: 600 }}
              >
                {t.tytul}
              </Link>
              <div style={{ fontSize: 12, color: '#555' }}>
                {t.range || 'Operatorzy i podstawy'}
              </div>
            </div>
            <div
              style={{
                color: isDone(t.id) ? 'green' : '#999',
                alignSelf: 'center',
              }}
            >
              {isDone(t.id) ? 'Zrobione' : 'Nie'}
            </div>
          </li>
        ))}
        {filtered.length === 0 && <li>Brak zadań</li>}
      </ul>
    </div>
  );
}
