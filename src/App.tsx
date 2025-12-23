import { useState, useEffect } from 'react';
import axios from 'axios';
import type { RandomUserResponse, UserData } from './types/user';
import './App.css';

const STORAGE_KEY = 'randomUser';
const API_URL = 'https://randomuser.me/api';

function App() {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Async function to fetch user data from API
  const fetchUser = async (): Promise<void> => {
    setLoading(true);
    setError(null);

    try {
      // Use axios with async/await to fetch data
      const response = await axios.get<RandomUserResponse>(API_URL);

      // Destructure the response to extract needed data
      const { results } = response.data;
      const [user] = results;
      const { name, email } = user;

      // Create user data object with full name and email
      const newUserData: UserData = {
        fullName: `${name.title} ${name.first} ${name.last}`,
        email: email,
        timestamp: new Date().toISOString(),
      };

      // Save to localStorage
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newUserData));

      // Update state
      setUserData(newUserData);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch user data';
      setError(errorMessage);
      console.error('Error fetching user:', err);
    } finally {
      setLoading(false);
    }
  };

  // Load user data from localStorage on component mount
  useEffect(() => {
    const loadUserFromStorage = (): void => {
      try {
        const storedData = localStorage.getItem(STORAGE_KEY);
        if (storedData) {
          const parsedData: UserData = JSON.parse(storedData);
          setUserData(parsedData);
        } else {
          // If no data in localStorage, fetch new user
          fetchUser();
        }
      } catch (err) {
        console.error('Error loading from localStorage:', err);
        // If error loading from localStorage, fetch new user
        fetchUser();
      }
    };

    loadUserFromStorage();
  }, []); // Empty dependency array - run only on mount

  // Handle refresh button click
  const handleRefresh = (): void => {
    fetchUser();
  };

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">Random User Generator</h1>

        <div className="card">
          {loading && (
            <div className="loading">
              <div className="spinner"></div>
              <p>Loading user data...</p>
            </div>
          )}

          {error && (
            <div className="error">
              <p>Error: {error}</p>
              <button onClick={handleRefresh} className="retry-button">
                Try Again
              </button>
            </div>
          )}

          {!loading && !error && userData && (
            <div className="user-info">
              <div className="info-row">
                <span className="label">Full Name:</span>
                <span className="value">{userData.fullName}</span>
              </div>
              <div className="info-row">
                <span className="label">Email:</span>
                <span className="value email">{userData.email}</span>
              </div>
              {userData.timestamp && (
                <div className="timestamp">
                  Last updated: {new Date(userData.timestamp).toLocaleString()}
                </div>
              )}
            </div>
          )}
        </div>

        <button
          onClick={handleRefresh}
          className="refresh-button"
          disabled={loading}
        >
          {loading ? 'Loading...' : 'Refresh User'}
        </button>

        <div className="footer">
          <p>Data fetched from <a href="https://randomuser.me" target="_blank" rel="noopener noreferrer">randomuser.me</a></p>
        </div>
      </div>
    </div>
  );
}

export default App;
