import React, { useState, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { tasks } from '../data/indeks';
import { useProgress } from '../context/ProgressContext';

export default function TaskView() {
  const { taskId } = useParams();
  const nav = useNavigate();
  const { isDone, markDone, markUndone } = useProgress();
  const task = tasks.find((t) => t.id === taskId);
  const [output, setOutput] = useState('');
  const iframeRef = useRef(null);

  if (!task)
    return (
      <div>
        Nie znaleziono zadania. <Link to="/">Wróć</Link>
      </div>
    );

  const runSolution = (code) => {
    const iframe = iframeRef.current;
    if (!iframe) return;
    const doc = iframe.contentWindow.document;
    const wrapped = `
      <!doctype html><html><head><meta charset="utf-8"></head><body>
      <script>
        try {
          document.write = function(s){ document.body.innerText += String(s); };
          ${code}
        } catch(e) {
          document.body.innerText = 'ERROR: ' + e.message;
        }
      <\/script>
      </body></html>
    `;
    doc.open();
    doc.write(wrapped);
    doc.close();
    setTimeout(() => {
      try {
        const txt = iframe.contentWindow.document.body.innerText || '';
        setOutput(txt);
      } catch {
        setOutput('Brak dostępu do wyniku');
      }
    }, 50);
  };

  const checkAndMark = () => {
    if (output.trim() === (task.oczekiwane || '').trim()) {
      markDone(task.id);
      alert('Zadanie oznaczone jako zrobione.');
    } else {
      alert('Wynik nie pasuje do oczekiwanego: ' + (task.oczekiwane || ''));
    }
  };

  return (
    <div>
      <button onClick={() => nav(-1)}>Wróć</button>
      <h2>{task.tytul}</h2>
      <div style={{ color: '#666', marginBottom: 12 }}>
        {task.range || 'Operatorzy i podstawy'}
      </div>
      <div
        style={{
          whiteSpace: 'pre-wrap',
          background: '#fafafa',
          padding: 12,
          borderRadius: 6,
        }}
      >
        {task.opis}
      </div>

      {task.rozw && (
        <>
          <div style={{ marginTop: 12 }}>
            <div style={{ fontSize: 13, marginBottom: 6 }}>
              Przykładowe rozwiązanie:
            </div>
            <pre
              style={{
                background: '#222',
                color: '#eee',
                padding: 12,
                borderRadius: 6,
              }}
            >
              {task.rozw}
            </pre>
            <div style={{ marginTop: 8 }}>
              <button onClick={() => runSolution(task.rozw)}>
                Uruchom przykład
              </button>
              <button
                onClick={() => {
                  runSolution(task.rozw);
                  setTimeout(checkAndMark, 120);
                }}
                style={{ marginLeft: 8 }}
              >
                Uruchom i sprawdź
              </button>
            </div>
            <div style={{ marginTop: 8 }}>
              <strong>Wynik:</strong> <span>{output}</span>
            </div>
          </div>
          <iframe
            ref={iframeRef}
            title="runner"
            style={{
              width: '100%',
              height: 140,
              border: '1px solid #ddd',
              marginTop: 12,
            }}
            sandbox="allow-scripts"
          ></iframe>
        </>
      )}

      <div style={{ marginTop: 12 }}>
        {isDone(task.id) ? (
          <button onClick={() => markUndone(task.id)}>
            Oznacz jako nie zrobione
          </button>
        ) : (
          <button onClick={() => markDone(task.id)}>
            Oznacz jako zrobione
          </button>
        )}
      </div>
    </div>
  );
}
