import React, { useState, useEffect } from 'react';
import './App.css';
import TodoList from './components/TodoList';
import TodoInput from './components/TodoInput';

function App() {
  const [newTodo, setNewTodo] = useState('');

  // Läs från localStorage direkt när state skapas
  const [todos, setTodos] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('todos')) || [];
    } catch {
      return [];
    }
  });

  // Spara till localStorage varje gång listan ändras
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // Lägga till
  function handleAdd() {
    const text = newTodo.trim();
    if (!text) return;

    const todo = {
      id: Date.now(),
      text: text,
      done: false
    };

    setTodos(prev => [todo, ...prev]);
    setNewTodo('');
  }

  // Radera
  function handleDelete(id) {
    setTodos(prev => prev.filter(t => t.id !== id));
  }

  // Toggle
  function handleToggle(id) {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  }

  const activeTodos = todos.filter(t => !t.done);
  const completedTodos = todos.filter(t => t.done);

  return (
    <main className="app">
      <h1 className="title">Todo-App</h1>

      {/* Ny komponent för inputfält + knapp */}
      <TodoInput
        value={newTodo}
        onChange={setNewTodo}
        onAdd={handleAdd}
      />

      <h2>Att göra:</h2>
      <TodoList
        todos={activeTodos}
        onToggle={handleToggle}
        onDelete={handleDelete}
      />

      <h2>Klara:</h2>
      <TodoList
        todos={completedTodos}
        onToggle={handleToggle}
        onDelete={handleDelete}
      />
    </main>
  );
}

export default App;
