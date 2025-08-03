import { useEffect, useState } from 'react';

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');

  useEffect(() => { fetchTodos(); }, []);

  async function fetchTodos() {
    const res = await fetch('/api/todos');
    setTodos(await res.json());
  }

  async function addTodo() {
    if (!newTodo.trim()) return;
    const res = await fetch('/api/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: newTodo }),
    });
    const data = await res.json();
    setTodos(prev => [...prev, data]);
    setNewTodo('');
  }

  async function deleteTodo(id) {
    await fetch('/api/todos', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    setTodos(prev => prev.filter(t => t._id !== id));
  }

  return (
    <div className="wrapper">
      <header>
        <h1>🧠 Webb‑Style To‑Do List</h1>
      </header>
      <div className="input-row">
        <input
          type="text"
          placeholder="What needs to be done?"
          value={newTodo}
          onChange={e => setNewTodo(e.target.value)}
        />
        <button onClick={addTodo}>➕ Add Task</button>
      </div>
      <div className="todo-grid">
        {todos.map(todo => (
          <div key={todo._id} className="todo-card">
            <p>{todo.text}</p>
            <button className="delete" onClick={() => deleteTodo(todo._id)}>🗑️</button>
          </div>
        ))}
      </div>
      <style jsx>{`
        .wrapper {
          max-width: 720px;
          margin: 3rem auto;
          padding: 2rem;
          font-family: 'Inter', sans-serif;
          background: #f9fafb;
          border-radius: 12px;
          box-shadow: 0 8px 24px rgba(0,0,0,0.05);
        }

        header h1 {
          text-align: center;
          font-size: 2.5rem;
          margin-bottom: 2rem;
          color: #111827;
        }

        .input-row {
          display: flex;
          gap: 0.75rem;
          margin-bottom: 2rem;
        }

        input {
          flex: 1;
          padding: 0.9rem 1rem;
          border-radius: 10px;
          border: 1px solid #d1d5db;
          font-size: 1.05rem;
          background: #fff;
          color: #111827; /* <-- this makes the text black */
          box-shadow: 0 1px 2px rgba(0,0,0,0.04);
          transition: border 0.2s;
        }

        input:focus {
          border-color: #3b82f6;
          outline: none;
        }

        button {
          background: linear-gradient(135deg, #6366f1, #3b82f6);
          color: white;
          border: none;
          padding: 0.9rem 1.4rem;
          border-radius: 10px;
          font-size: 1rem;
          font-weight: 500;
          cursor: pointer;
          transition: background 0.3s ease;
        }

        button:hover {
          background: linear-gradient(135deg, #4f46e5, #2563eb);
        }

        .todo-grid {
          display: grid;
          gap: 1.2rem;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
        }

        .todo-card {
          background: white;
          padding: 1.2rem;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
          position: relative;
          transition: transform 0.2s ease, box-shadow 0.3s ease;
        }

        .todo-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 6px 16px rgba(0,0,0,0.1);
        }

        .todo-card p {
          margin: 0;
          color: #111827;
          font-size: 1rem;
          line-height: 1.5;
        }

        .delete {
          position: absolute;
          top: 8px;
          right: 8px;
          background: transparent;
          border: none;
          font-size: 1.2rem;
          color: #ef4444;
          cursor: pointer;
          transition: transform 0.2s;
        }

        .delete:hover {
          transform: scale(1.2);
        }
      `}</style>
    </div>
  );
}
