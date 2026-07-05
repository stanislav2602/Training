import { useState, useEffect } from 'react';
import { sortEntriesByDate, mergeEntry } from '../utils/dateHelpers';

const STORAGE_KEY = 'steps_data';

const INITIAL_ENTRIES = [
];

export function useEntries() {
  const [entries, setEntries] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length) return parsed;
      } catch (error) {
        console.warn('Ошибка парсинга данных:', error);
      }
    }
    return INITIAL_ENTRIES;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries]);

  const sortedEntries = sortEntriesByDate(entries);

  const addEntry = (date, km) => {
    const merged = mergeEntry(entries, date, km);
    setEntries(merged);
  };

  const deleteEntry = (date) => {
    const filtered = entries.filter(e => e.date !== date);
    setEntries(filtered);
  };

  const updateEntry = (oldDate, newDate, km) => {
    let newEntries = entries.filter(e => e.date !== oldDate);
    if (oldDate !== newDate) {
      newEntries = mergeEntry(newEntries, newDate, km);
    } else {
      const idx = newEntries.findIndex(e => e.date === newDate);
      if (idx !== -1) {
        newEntries[idx] = { ...newEntries[idx], km };
      } else {
        newEntries.push({ date: newDate, km });
      }
    }
    setEntries(newEntries);
  };

  return {
    entries: sortedEntries,
    addEntry,
    deleteEntry,
    updateEntry
  };
}