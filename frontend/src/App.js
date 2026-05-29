import React, { useState, useEffect } from 'react';
import { auth } from './firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import Login from './Login';
import axios from 'axios';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [contentType, setContentType] = useState('Blog Post');
  const [topic, setTopic] = useState('');
  const [tone, setTone] = useState('Professional');
  const [length, setLength] = useState('Medium');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
      if (currentUser) {
        const saved = localStorage.getItem(`history_${currentUser.uid}`);
        if (saved) setHistory(JSON.parse(saved));
      }
    });
    return unsubscribe;
  }, []);

  const handleGenerate = async () => {
    if (!topic) return alert('Please enter a topic!');
    setLoading(true);
    setOutput('');
    try {
      const response = await axios.post('https://ai-content-generator-backend-6q4k.onrender.com/generate', {
        contentType, topic, tone, length
      });
      const newContent = response.data.content;
      setOutput(newContent);

      const newEntry = {
        id: Date.now(),
        contentType,
        topic,
        tone,
        length,
        content: newContent,
        date: new Date().toLocaleDateString()
      };
      const updatedHistory = [newEntry, ...history];
      setHistory(updatedHistory);
      localStorage.setItem(`history_${user.uid}`, JSON.stringify(updatedHistory));
    } catch (error) {
      setOutput('Something went wrong. Please try again.');
    }
    setLoading(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    alert('Copied to clipboard!');
  };

  const handleLogout = () => {
    signOut(auth);
    setHistory([]);
  };

  if (authLoading) return <div style={{color:'white', textAlign:'center', marginTop:'50px'}}>Loading...</div>;
  if (!user) return <Login />;

  return (
    <div className="app">
      <div className="sidebar">
        <h1>✨ AI Content Generator</h1>
        <p>Welcome, {user.email}</p>

        <label>Content Type</label>
        <select value={contentType} onChange={e => setContentType(e.target.value)}>
          <option>Blog Post</option>
          <option>LinkedIn Post</option>
          <option>Email</option>
          <option>Instagram Caption</option>
          <option>Twitter Thread</option>
        </select>

        <label>Topic</label>
        <input
          type="text"
          placeholder="e.g. Future of AI in Healthcare"
          value={topic}
          onChange={e => setTopic(e.target.value)}
        />

        <label>Tone</label>
        <select value={tone} onChange={e => setTone(e.target.value)}>
          <option>Professional</option>
          <option>Casual</option>
          <option>Funny</option>
          <option>Inspirational</option>
          <option>Formal</option>
        </select>

        <label>Length</label>
        <select value={length} onChange={e => setLength(e.target.value)}>
          <option>Short</option>
          <option>Medium</option>
          <option>Long</option>
        </select>

        <button onClick={handleGenerate} disabled={loading}>
          {loading ? 'Generating...' : '⚡ Generate'}
        </button>

        <button className="logout-btn" onClick={handleLogout}>🚪 Logout</button>

        {history.length > 0 && (
          <div className="history">
            <h3>📜 History</h3>
            {history.map(item => (
              <div key={item.id} className="history-item" onClick={() => setOutput(item.content)}>
                <span className="history-type">{item.contentType}</span>
                <span className="history-topic">{item.topic}</span>
                <span className="history-date">{item.date}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="output">
        <div className="output-header">
          <h2>Generated Content</h2>
          {output && <button onClick={handleCopy}>📋 Copy</button>}
        </div>
        {loading && <div className="loading">✨ Generating your content...</div>}
        {!loading && !output && <div className="placeholder">Your generated content will appear here...</div>}
        {!loading && output && <div className="content-box">{output}</div>}
      </div>
    </div>
  );
}

export default App;