import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';
import { auth, provider, signInWithPopup } from './fireBase';

const LoginPopup = ({ setShowLogin, onLogin }) => {
  const [currState, setCurrState] = useState("Sign Up");
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  const handleClose = () => {
    setShowLogin(false);
    navigate('/');
  };

  const handleGoogleSignIn = () => {
    setLoading(true);
    signInWithPopup(auth, provider)
      .then((result) => {
        const user = result.user;
        console.log("Google Sign-in User Info:", user);
        saveUserAndNotify(user);
      })
      .catch((error) => {
        console.error("Error during Google sign-in:", error);
        setErrorMessage("Google sign-in failed. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleSignUp = async () => {
    setLoading(true);
    const userData = { name, email, password };
    
    try {
      const response = await fetch('http://192.168.192.182:3300/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      
      const result = await response.json();
      console.log('Sign-up Success:', result);

      saveUserAndNotify(result.user);
    } catch (error) {
      console.error('Sign-up Error:', error);
      setErrorMessage('Failed to create account. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    setLoading(true);
    const loginData = { email, password };

    try {
      const response = await fetch('http://192.168.192.182:3300/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(loginData),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const result = await response.json();
      console.log('Login Success:', result);

      saveUserAndNotify(result.user);
    } catch (error) {
      console.error('Login Error:', error);
      setErrorMessage('Login failed. Please check your email or password.');
    } finally {
      setLoading(false);
    }
  };

  const saveUserAndNotify = (user) => {
    if (user) {
      console.log("Saving user data:", user);
      localStorage.setItem('user', JSON.stringify(user));
      onLogin(user);
      setShowLogin(false);
      navigate('/');
    } else {
      console.error("Invalid user data received");
      setErrorMessage("Login failed. Please try again.");
    }
  };

  const handleButtonClick = () => {
    if (currState === "Sign Up") {
      handleSignUp();
    } else if (currState === "Login") {
      handleLogin();
    }
  };

  return (
    <div className='login-popup'>
      <div className="login-popup-container">
        <div className="login-popup-title">
          <h2>{currState}</h2>
          <span className="close-btn" onClick={handleClose}>&times;</span>
        </div>

        {errorMessage && <div className="error-message">{errorMessage}</div>}

        <div className="login-popup-inputs">
          {currState === "Sign Up" && (
            <input 
              type="text" 
              placeholder='Your name' 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              disabled={loading}
            />
          )}
          <input 
            type="email" 
            placeholder='Your email' 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            disabled={loading}
          />
          <input 
            type="password" 
            placeholder='Password' 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            disabled={loading}
          />
        </div>

        <button onClick={handleButtonClick} disabled={loading}>
          {loading ? "Processing..." : currState === "Login" ? "Login" : "Create account"}
        </button>

        <div className="login-popup-condition">
          <input type="checkbox" disabled={loading} />
          <p>By continuing, I agree to the terms of use & privacy policy.</p>
        </div>

        <button 
          onClick={handleGoogleSignIn} 
          className="google-sign-in-button" 
          disabled={loading}
        >
          {loading ? "Signing in with Google..." : "Sign in with Google"}
        </button>

        {currState === "Login" ? (
          <p>Create a new account? <span onClick={() => setCurrState('Sign Up')}>Click here</span></p>
        ) : (
          <p>Already have an account? <span onClick={() => setCurrState('Login')}>Login here</span></p>
        )}
      </div>
    </div>
  );
};

export default LoginPopup;
