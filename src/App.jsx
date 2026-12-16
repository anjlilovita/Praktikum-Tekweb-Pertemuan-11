
import { useState } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('semua');

  // Menambahkan tugas
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false
    };

    setTodos(prev => [...prev, newTodo]);
  };

  // Menandai tugas selesai
  const toggleTodo = (id) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  // Menghapus tugas
  const deleteTodo = (id) => {
    setTodos(prev =>
      prev.filter(todo => todo.id !== id)
    );
  };

  // Filter tugas
  const filteredTodos = todos.filter(todo => {
    if (filter === 'aktif') return !todo.completed;
    if (filter === 'selesai') return todo.completed;
    return true;
  });

  // Menghitung tugas selesai
  const completedCount = todos.filter(
    todo => todo.completed
  ).length;

  return (
    <div className="app">
      <div className="todo-container">

        <h1>To-Do List</h1>
        <p className="subtitle">
          Catat dan selesaikan kegiatanmu!
        </p>

        <TodoForm onAddTodo={addTodo} />

        <div className="todo-stats">
          <span>Total tugas: {todos.length}</span>
          <span>Selesai: {completedCount}</span>
        </div>

        <div className="filter-buttons">
          <button
            className={filter === 'semua' ? 'active' : ''}
            onClick={() => setFilter('semua')}
          >
            Semua
          </button>

          <button
            className={filter === 'aktif' ? 'active' : ''}
            onClick={() => setFilter('aktif')}
          >
            Aktif
          </button>

          <button
            className={filter === 'selesai' ? 'active' : ''}
            onClick={() => setFilter('selesai')}
          >
            Selesai
          </button>
        </div>

        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />

      </div>
    </div>
  );
}

export default App;
