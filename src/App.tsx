import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ChatProvider } from './context/ChatContext';
import Layout from './components/Layout';
import ChatPage from './pages/ChatPage';
import SettingsPage from './pages/SettingsPage';
import ModelsPage from './pages/ModelsPage';
import './App.css';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [serverStatus, setServerStatus] = useState<'checking' | 'online' | 'offline'>('checking');

  useEffect(() => {
    // Check if the Flask server is running
    const checkServer = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/health');
        if (response.ok) {
          setServerStatus('online');
        } else {
          setServerStatus('offline');
        }
      } catch (error) {
        console.error('Server is not running:', error);
        setServerStatus('offline');
      } finally {
        setIsLoading(false);
      }
    };

    checkServer();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-lg">Loading OfflineGPT...</p>
        </div>
      </div>
    );
  }

  if (serverStatus === 'offline') {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white p-4">
        <div className="text-center max-w-md">
          <h1 className="text-2xl font-bold text-red-500 mb-4">Server Offline</h1>
          <p className="mb-6">
            The AI server is not running. Please make sure the Flask backend is running on port 5000.
          </p>
          <div className="bg-gray-800 p-4 rounded-lg text-left font-mono text-sm overflow-x-auto">
            <p className="text-green-400"># Start the backend server</p>
            <p className="text-gray-400">cd backend</p>
            <p className="text-gray-400">python app.py</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <ThemeProvider>
      <ChatProvider>
        <Router>
          <Layout>
            <Routes>
              <Route path="/" element={<ChatPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/models" element={<ModelsPage />} />
            </Routes>
          </Layout>
        </Router>
      </ChatProvider>
    </ThemeProvider>
  );
};

export default App;
