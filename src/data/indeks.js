import operatorzy from './tasks/01_operatorzy';

const tasks = [...operatorzy];

// utwórz zakresy na podstawie pola range lub domyślnego "Operatorzy i podstawy"
const rangesMap = new Map();
tasks.forEach((t) => {
  const range = t.range || 'Operatorzy i podstawy';
  if (!rangesMap.has(range))
    rangesMap.set(range, {
      id: range.toLowerCase().replace(/\s+/g, '-'),
      name: range,
    });
});
const ranges = Array.from(rangesMap.values());

export { tasks, ranges };
export default { tasks, ranges };
