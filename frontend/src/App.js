import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './Home';
import SignIn from './Signin';
import './App.css';
import NavBar from './NavBar';
import Login from './Login';
import ChatBot from './ChatBot';
import Search from './Search';
import AboutUs from './AboutUs';
import LoginPopup from './Login';
import Archive from './Archive';
import DetailPage from './Details';
import MyLibrary from './Mylib';

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [user, setUser] = useState(null);
  const [fetchedArchiveData, setFetchedArchiveData] = useState([]);

  useEffect(() => {
    console.log("Testing localStorage...");
    localStorage.setItem('testKey', 'testValue');
    const testValue = localStorage.getItem('testKey');
    console.log("Test localStorage value:", testValue);
    localStorage.removeItem('testKey');
  }, []);
  
  const toggleLoginPopup = () => {
    setShowLogin(!showLogin);
  };

  // Handle user login and store the user data in localStorage
  const handleLogin = (userData) => {
    if (userData) {
      console.log('User Data to Store:', userData);
      const userString = JSON.stringify(userData);
      localStorage.setItem('user', userString);
      console.log('Stored user data:', userString); // New debug log
      setUser(userData);
      setShowLogin(false);
    } else {
      console.error('Invalid user data provided.');
    }
  };

  // Handle user logout and clear the user data from localStorage
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    console.log('User data cleared from localStorage'); // New debug log
  };

  // Check if there's a user in localStorage when the app first loads
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    console.log('Stored User from localStorage:', storedUser);

    if (storedUser && storedUser !== 'undefined') {
      try {
        const parsedUser = JSON.parse(storedUser);
        console.log('Restored User:', parsedUser);
        setUser(parsedUser);
      } catch (error) {
        console.error('Error parsing user data from localStorage:', error);
        localStorage.removeItem('user'); // Remove invalid data
      }
    } else {
      console.log('No valid user data found in localStorage.');
    }

    const fetchArchive = async () => {
      try {
        const response = await fetch('http://192.168.192.182:3300/return-all', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          }
        });
        const data = await response.json();
        setFetchedArchiveData(data);
      } catch (error) {
        console.error('Error fetching archive data:', error);
      }
    };

    fetchArchive();
  }, []);

  // New useEffect to log user state changes
  useEffect(() => {
    console.log('Current user state:', user);
  }, [user]);

  return (
    <Router>
      <div className="app">
        <NavBar user={user} onLogout={handleLogout} toggleLoginPopup={toggleLoginPopup} />
         
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/search" element={<Search user={user}/>} />
          <Route path="/contact" element={<AboutUs />} />
          <Route path="/archive" element={<Archive />} />
          <Route path="/mylib" element={< MyLibrary user={user}/>}/>
          {fetchedArchiveData.map((item, index) => (
            <Route
              key={index}
              path={`/detail/${item.title}`}
              element={<DetailPage user={user} cases={item.cases} />}
            />
          ))}
        </Routes>

        <ChatBot />

        {showLogin && <LoginPopup setShowLogin={setShowLogin} onLogin={handleLogin} />}
      </div>
    </Router>
  );
}

export default App;