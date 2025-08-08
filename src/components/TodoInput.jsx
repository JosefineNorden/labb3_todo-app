import React from 'react';

function TodoInput({ value, onChange, onAdd }) {
  // Hanterar både Enter och klick
  function handleSubmit(e) {
    e.preventDefault();     // förhindra sidladdning
    onAdd();                // be föräldern lägga till todo
  }

  return (
    <form className="row" onSubmit={handleSubmit}>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Skriv en ny to-do här!"
      />
      <button type="submit" disabled={!value.trim()}>
        Lägg till
      </button>
    </form>
  );
}

export default TodoInput;
