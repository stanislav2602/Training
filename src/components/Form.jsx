import React, { forwardRef } from 'react';
import './Form.css';

const Form = forwardRef(({
  date,
  km,
  onDateChange,
  onKmChange,
  onSubmit,
  onCancel,
  isEditing
}, ref) => {
  return (
    <div className="form-container">
      <form onSubmit={onSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="date">Дата (ДД.ММ.ГГ)</label>
            <input
              id="date"
              type="text"
              placeholder="ДД.ММ.ГГ"
              value={date}
              onChange={(e) => onDateChange(e.target.value)}
              ref={ref}
            />
          </div>
          <div className="form-group">
            <label htmlFor="km">Пройдено км</label>
            <input
              id="km"
              type="text"
              placeholder="0.0"
              value={km}
              onChange={(e) => onKmChange(e.target.value)}
            />
          </div>
          <div className="form-actions">
            {isEditing ? (
              <>
                <button type="submit" className="btn btn-success">OK</button>
                <button type="button" className="btn btn-secondary" onClick={onCancel}>
                  Отмена
                </button>
              </>
            ) : (
              <button type="submit" className="btn btn-primary">OK</button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
});

Form.displayName = 'Form';

export default Form;