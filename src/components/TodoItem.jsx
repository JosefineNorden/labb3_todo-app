import React from 'react';

function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={`item ${todo.done ? 'done' : ''}`}>
      <label>
        <input
          type="checkbox"
          checked={todo.done}
          onChange={() => onToggle(todo.id)}
        />
        {todo.text}
      </label>
      <button className="delete" onClick={() => onDelete(todo.id)}>
        Radera
      </button>
    </li>
  );
}

export default TodoItem;
