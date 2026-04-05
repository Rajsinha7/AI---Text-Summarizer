import React, { useState } from 'react';
import './App.css';

function App() {
  const [text, setText] = useState('');
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSummarize = async () => {
    if (!text.trim()) {
      setError('Please enter some text to summarize.');
      return;
    }

    setLoading(true);
    setError(null);
    setSummary('');

    try {
      console.log('Sending text to backend...');
      const response = await fetch('http://localhost:5000/summarize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch summary');
      }

      setSummary(data.summary);
    } catch (err) {
      console.error('Frontend Error:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App" style={{ padding: '20px', fontFamily: 'Arial, sans-serif', maxWidth: '800px', margin: '0 auto' }}>
      <h1>AI Text Summarizer</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <textarea
          style={{ width: '100%', height: '200px', padding: '10px', fontSize: '16px' }}
          placeholder="Paste your text here to summarize..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>

      <button 
        onClick={handleSummarize} 
        disabled={loading}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          cursor: loading ? 'not-allowed' : 'pointer',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '5px'
        }}
      >
        {loading ? 'Processing...' : 'Summarize'}
      </button>

      {error && (
        <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#ffebee', color: '#c62828', borderRadius: '5px' }}>
          <strong>Error: </strong> {error}
        </div>
      )}

      {summary && (
        <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#e8f5e9', border: '1px solid #4caf50', borderRadius: '5px' }}>
          <h2>Summary:</h2>
          <p style={{ lineHeight: '1.6' }}>{summary}</p>
        </div>
      )}
    </div>
  );
}

export default App;