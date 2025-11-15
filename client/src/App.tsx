import { useState, useEffect } from 'react';
import * as api from './api.ts';
import Auth from './components/Auth.tsx';
import CalculationNode from './components/CalculationNode.tsx';
import NewNodeForm from './components/NewNodeForm.tsx';

export interface Node {
  _id: string;
  value: number;
  operator: string | null;
  operand: number | null;
  author: { username: string };
  parent: string | null;
  children: Node[];
  createdAt: string;
}

function App() {
  const [nodes, setNodes] = useState<Node[]>([]);
  const [token, setToken] = useState<string | null>(
    localStorage.getItem('token')
  );
  const [username, setUsername] = useState<string | null>(
    localStorage.getItem('username')
  );
  const [error, setError] = useState<string | null>(null);

  const loadTree = async () => {
    try {
      const data = await api.fetchTree();
      setNodes(data);
      setError(null);
    } catch (err: any) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadTree();
  }, []);

  const handleLogin = async (user: string, pass: string) => {
    try {
      const data = await api.login(user, pass);
      setToken(data.token);
      setUsername(data.username);
      localStorage.setItem('token', data.token);
      localStorage.setItem('username', data.username);
      setError(null);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleRegister = async (user: string, pass: string) => {
    try {
      await api.register(user, pass);
      setError('Registration successful! Please log in.');
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleLogout = () => {
    setToken(null);
    setUsername(null);
    localStorage.removeItem('token');
    localStorage.removeItem('username');
  };

  const handlePostRoot = async (value: number) => {
    if (!token) return;
    try {
      const updatedTree = await api.postRootNode(value, token);
      setNodes(updatedTree); 
      setError(null);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handlePostReply = async (
    parentId: string,
    operator: string,
    operand: number
  ) => {
    if (!token) return;
    try {
      const updatedTree = await api.postReply(parentId, operator, operand, token);
      setNodes(updatedTree); 
      setError(null);
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="app-container">
      <div className="header">
        <h1>Number Tree</h1>
        {username && (
          <div>
            Logged in as <strong>{username}</strong>
            <button onClick={handleLogout} style={{ marginLeft: '10px' }}>
              Log Out
            </button>
          </div>
        )}
      </div>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {!token ? (
        <Auth onLogin={handleLogin} onRegister={handleRegister} />
      ) : (
        <NewNodeForm onSubmit={handlePostRoot} />
      )}

      <div className="tree-container">
        <h2>Discussions</h2>
        {nodes.map((node) => (
          <CalculationNode
            key={node._id}
            node={node}
            onReply={handlePostReply}
            isLoggedIn={!!token}
          />
        ))}
      </div>
    </div>
  );
}

export default App;