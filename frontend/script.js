
import React, { useEffect, useState } from 'react';

function App() {
  const [apiStatus, setApiStatus] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHealthCheck();
  }, []);

  const fetchHealthCheck = async () => {
    try {
      const response = await fetch('http://localhost:8000/');
      const data = await response.json();
      setApiStatus(data);
      setLoading(false);
    } catch (error) {
      console.error('Error connecting to backend:', error);
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <h1>Restaurant Location Prediction</h1>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div>
          <p>Status: {apiStatus.status}</p>
          <p>Timestamp: {apiStatus.timestamp}</p>
          <p>Version: {apiStatus.version}</p>
        </div>
      )}
    </div>
  );
}

export default App;