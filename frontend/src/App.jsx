import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css"; // Import CSS file
import Login from "./components/Login";
import Register from "./components/Register";

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [showRegister, setShowRegister] = useState(false);
  const [loading, setLoading] = useState(true);

  // Check for existing authentication on load
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");
    
    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
      fetchTodos(storedToken);
    } else {
      setLoading(false);
    }
  }, []);

  // Fetch todos with authentication
  const fetchTodos = async (authToken) => {
    try {
      const response = await axios.get("http://localhost:5002/api/todos", {
        headers: {
          Authorization: `Bearer ${authToken}`
        }
      });
      setTodos(response.data);
    } catch (error) {
      console.error("Failed to fetch todos:", error);
      if (error.response?.status === 401) {
        handleLogout();
      }
    } finally {
      setLoading(false);
    }
  };

  // Authentication handlers
  const handleLogin = (userData, authToken) => {
    setUser(userData);
    setToken(authToken);
    fetchTodos(authToken);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setToken(null);
    setTodos([]);
  };

  // Add new todo
  const addTodo = async () => {
    if (!newTodo.trim() || !token) return;
    
    try {
      const res = await axios.post("http://localhost:5002/api/todos", {
        text: newTodo,
        completed: false,
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setTodos([...todos, res.data]);
      setNewTodo("");
    } catch (error) {
      console.error("Failed to add todo:", error);
      if (error.response?.status === 401) {
        handleLogout();
      }
    }
  };

  // Delete todo
  const deleteTodo = async (id) => {
    try {
      await axios.delete(`http://localhost:5002/api/todos/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setTodos(todos.filter((todo) => todo._id !== id));
    } catch (error) {
      console.error("Failed to delete todo:", error);
      if (error.response?.status === 401) {
        handleLogout();
      }
    }
  };

  // Toggle done
  const toggleDone = async (id) => {
    const todo = todos.find(t => t._id === id);
    if (!todo) return;
    
    try {
      const response = await axios.put(`http://localhost:5002/api/todos/${id}`, {
        completed: !todo.completed
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setTodos(todos.map(t => t._id === id ? response.data : t));
    } catch (error) {
      console.error("Failed to update todo:", error);
      if (error.response?.status === 401) {
        handleLogout();
      }
    }
  };

  // Show loading state
  if (loading) {
    return (
      <div className="app-container">
        <div className="todo-card">
          <h1 className="title">Loading...</h1>
        </div>
      </div>
    );
  }


  // Show authentication if not logged in
  if (!user || !token) {
    return showRegister ? (
      <Register 
        onLogin={handleLogin} 
        onSwitchToLogin={() => setShowRegister(false)} 
      />
    ) : (
      <Login 
        onLogin={handleLogin} 
        onSwitchToRegister={() => setShowRegister(true)} 
      />
    );
  }

  // Show main app if logged in
  return (
    <div className="app-container">
      <div className="todo-card">
        <div className="header">
          <h1 className="title">✅ Todo List</h1>
          <div className="user-info">
            <span>Welcome, {user.username}!</span>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>

        {/* Input + Add Button */}
        <div className="input-container">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="Add a new todo..."
            className="todo-input"
            onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          />
          <button onClick={addTodo} className="add-btn">
            Add
          </button>
        </div>

        {/* Todo List */}
        <ul className="todo-list">
          {todos.length === 0 ? (
            <li className="no-todos">No todos yet. Add one above!</li>
          ) : (
            todos.map((todo) => (
              <li key={todo._id} className="todo-item">
                <span className={todo.completed ? "done-text" : ""}>{todo.text}</span>
                <div className="actions">
                  <button
                    onClick={() => toggleDone(todo._id)}
                    className={`done-btn ${todo.completed ? 'completed' : ''}`}
                  >
                    {todo.completed ? '✓' : '○'}
                  </button>
                  <button
                    onClick={() => deleteTodo(todo._id)}
                    className="delete-btn"
                  >
                    ❌
                  </button>
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}

export default App;
