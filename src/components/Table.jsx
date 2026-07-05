import React from 'react';
import './Table.css';

function Table({ entries, onEdit, onDelete, editDate }) {
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th className="col-date">Дата (ДД.ММ.ГГ)</th>
            <th className="col-km">Пройдено км</th>
            <th className="col-actions">Действия</th>
          </tr>
        </thead>
        <tbody>
          {entries.length === 0 ? (
            <tr>
              <td colSpan="3" className="empty-message">Нет данных</td>
            </tr>
          ) : (
            entries.map((entry) => (
              <tr key={entry.date} className={editDate === entry.date ? 'editing' : ''}>
                <td className="col-date">{entry.date}</td>
                <td className="col-km">
                  <span className="km-value">{entry.km.toFixed(1)}</span>
                </td>
                <td className="col-actions">
                  <button
                    className="action-btn edit"
                    onClick={() => onEdit(entry)}
                    title="Редактировать"
                  >
                    ✎
                  </button>
                  <button
                    className="action-btn delete"
                    onClick={() => onDelete(entry.date)}
                    title="Удалить"
                  >
                    ✘
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Table;