import React, { createContext, useContext, useEffect, useState } from 'react';

const ProgressContext = createContext();

export function ProgressProvider({ children }) {
  const [doneIds, setDoneIds] = useState(() => {
    try {
      const raw = localStorage.getItem('zadania_progress_v1');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('zadania_progress_v1', JSON.stringify(doneIds));
    } catch {}
  }, [doneIds]);

  const markDone = (id) =>
    setDoneIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  const markUndone = (id) => setDoneIds((prev) => prev.filter((x) => x !== id));
  const isDone = (id) => doneIds.includes(id);

  return (
    <ProgressContext.Provider value={{ doneIds, markDone, markUndone, isDone }}>
      {children}
    </ProgressContext.Provider>
  );
}

export const useProgress = () => useContext(ProgressContext);
export default ProgressContext;
