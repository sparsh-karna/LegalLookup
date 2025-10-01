import React from 'react';
import './SignIn.css';
import NavBar from './NavBar';
import { auth, provider, signInWithPopup } from './fireBase';

function SignIn() {

  const handleGoogleSignIn = () => {
    signInWithPopup(auth, provider)
      .then((result) => {
        const user = result.user;
        console.log("User Info:", user);
        // Redirect to another page or perform further actions
      })
      .catch((error) => {
        console.error("Error during sign in:", error);
      });
  };

  return (
    <div className="sign-in-container">
      
      <h2>Sign In</h2>
      <form className="sign-in-form">
        <div className="input-group">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" placeholder="Enter your email" />
        </div>
        <div className="input-group">
          <label htmlFor="password">Password</label>
          <input type="password" id="password" placeholder="Enter your password" />
        </div>
        <button type="submit" className="sign-in-button">Sign In</button>
      </form>

      <div className="or-separator">OR</div>

      <button onClick={handleGoogleSignIn} className="google-sign-in-button">
        Sign in with Google
      </button>
      
    </div>
  );
}

export default SignIn;
