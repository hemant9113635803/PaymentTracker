import React, { useEffect, useState } from 'react';

function App() {
  const [msg, setMsg] = useState('Loading...');

  useEffect(() => {
    fetch('/api/hello')
      .then(res => res.json())
      .then(data => setMsg(data.message))
      .catch(() => setMsg('Could not reach backend'));
  }, []);

  return (
    <div style={{padding:20}}>
      <h1>PaymentTracker (React + Spring Boot)</h1>
      <p>{msg}</p>
    </div>
  );
}

export default App;
