import React, { useState, useRef } from 'react';
import './App.css';
import Form from './components/Form';
import Table from './components/Table';
import { useEntries } from './hooks/useEntries';
import { isValidDate, parseDate, formatDate } from './utils/dateHelpers';

function App() {
  const { entries, addEntry, deleteEntry, updateEntry } = useEntries();
  const [date, setDate] = useState('');
  const [km, setKm] = useState('');
  const [editTarget, setEditTarget] = useState(null);
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const dateStr = date.trim();
    const kmStr = km.trim().replace(',', '.');

    if (!dateStr || !kmStr) {
      alert('Заполните оба поля');
      return;
    }

    if (!isValidDate(dateStr)) {
      alert('Введите дату в формате ДД.ММ.ГГ (например 21.07.20)');
      return;
    }

    const kmValue = parseFloat(kmStr);
    if (isNaN(kmValue) || kmValue <= 0) {
      alert('Введите положительное число (км)');
      return;
    }

    const parsed = parseDate(dateStr);
    const formattedDate = formatDate(parsed);

    if (editTarget) {
      updateEntry(editTarget.date, formattedDate, kmValue);
      setEditTarget(null);
    } else {
      addEntry(formattedDate, kmValue);
    }

    setDate('');
    setKm('');
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const handleEdit = (entry) => {
    setEditTarget(entry);
    const parts = entry.date.split('.');
    const shortDate = `${parts[0]}.${parts[1]}.${parts[2].slice(-2)}`;
    setDate(shortDate);
    setKm(String(entry.km));
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const handleCancelEdit = () => {
    setEditTarget(null);
    setDate('');
    setKm('');
  };

  const handleDelete = (dateToDelete) => {
    if (window.confirm(`Удалить запись за ${dateToDelete}?`)) {
      deleteEntry(dateToDelete);
      if (editTarget && editTarget.date === dateToDelete) {
        handleCancelEdit();
      }
    }
  };

  return (
    <div className="app">
      <div className="app-title">Steps</div>
      <div className="app-subtitle">Учёт тренировок</div>

      <Form
        ref={inputRef}
        date={date}
        km={km}
        onDateChange={setDate}
        onKmChange={setKm}
        onSubmit={handleSubmit}
        onCancel={handleCancelEdit}
        isEditing={!!editTarget}
      />

      <Table
        entries={entries}
        onEdit={handleEdit}
        onDelete={handleDelete}
        editDate={editTarget?.date}
      />

      <div className="footer-hint">
        {editTarget ? `✎ Редактирование: ${editTarget.date}` : '✓ Данные сохраняются автоматически'}
      </div>
    </div>
  );
}

export default App;