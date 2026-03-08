import React, { useState, useEffect } from 'react';

const PAGE_SIZE = 5;

export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(1);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  // Filter todos
  const filteredTodos = todos.filter((todo) =>
    todo.text.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  // Pagination logic
  const start = (page - 1) * PAGE_SIZE;
  const paginatedTodos = filteredTodos.slice(start, start + PAGE_SIZE);
  const totalPages = Math.ceil(filteredTodos.length / PAGE_SIZE);

  // Add or update todo
  const handleSubmit = () => {
    if (!text) return;

    if (editingId) {
      setTodos(
        todos.map((todo) => (todo.id === editingId ? { ...todo, text } : todo))
      );
      setEditingId(null);
    } else {
      setTodos([...todos, { id: Date.now(), text }]);
    }

    setText('');
  };

  // Edit
  const handleEdit = (todo) => {
    setText(todo.text);
    setEditingId(todo.id);
  };

  // Delete
  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div style={{ width: '400px', margin: 'auto' }}>
      <h2>Todo App</h2>

      {/* Search */}
      <input
        placeholder="Search todos..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <br />
      <br />

      {/* Input */}
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter todo"
      />

      <button onClick={handleSubmit}>{editingId ? 'Update' : 'Add'}</button>

      <hr />

      {/* Todo List */}
      {paginatedTodos.map((todo) => (
        <div key={todo.id}>
          {todo.text}

          <button onClick={() => handleEdit(todo)}>Edit</button>

          <button onClick={() => handleDelete(todo.id)}>Delete</button>
        </div>
      ))}

      <hr />

      {/* Pagination */}
      <div>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          <button key={p} onClick={() => setPage(p)}>
            {p}
          </button>
        ))}
      </div>
    </div>
  );
}
