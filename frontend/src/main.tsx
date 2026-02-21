import React from 'react';
import ReactDOM from 'react-dom/client';

function App() {
  return (
    <main style={{ fontFamily: 'Arial, sans-serif', margin: '2rem' }}>
      <h1>PG Management</h1>
      <p>Phase 1 scaffold is ready.</p>
    </main>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
