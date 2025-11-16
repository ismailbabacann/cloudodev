import React, { useState, useEffect } from "react";
import { PublicClientApplication } from "@azure/msal-browser";
import { MsalProvider, useMsal } from "@azure/msal-react";
import { msalConfig, loginRequest } from "./authConfig";
import "./App.css";

const pca = new PublicClientApplication(msalConfig);

function SignInButton() {
  const { instance } = useMsal();

  const handleSignIn = async () => {
    try {
      const result = await instance.loginPopup(loginRequest);
      console.log("Signed in:", result);
    } catch (error) {
      console.error("Sign in error:", error);
      alert("Sign in failed: " + error.message);
    }
  };

  return (
    <button onClick={handleSignIn} className="btn btn-primary">
      Sign In
    </button>
  );
}

function SignOutButton() {
  const { instance } = useMsal();

  const handleSignOut = async () => {
    try {
      await instance.logout();
    } catch (error) {
      console.error("Sign out error:", error);
    }
  };

  return (
    <button onClick={handleSignOut} className="btn btn-secondary">
      Sign Out
    </button>
  );
}

function Profile() {
  const { accounts } = useMsal();
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (accounts && accounts.length > 0) {
      const account = accounts[0];
      setUser({
        name: account.name || "User",
        email: account.username || "No email",
      });
      console.log("User profile:", account);
    }
  }, [accounts]);

  if (!user) {
    return <p>Loading profile...</p>;
  }

  return (
    <div className="profile">
      <h2>Welcome, {user.name}!</h2>
      <p>
        <strong>Email:</strong> {user.email}
      </p>
      <p className="status">✅ You are signed in</p>
    </div>
  );
}

function AppContent() {
  const { accounts } = useMsal();
  const isAuthenticated = accounts && accounts.length > 0;

  return (
    <div className="app-container">
      <div className="card">
        <h1>🔐 Microsoft Entra ID Demo</h1>

        {!isAuthenticated ? (
          <div className="signin-section">
            <p>Please sign in to access your profile</p>
            <SignInButton />
          </div>
        ) : (
          <div className="signin-section">
            <Profile />
            <SignOutButton />
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <MsalProvider instance={pca}>
      <AppContent />
    </MsalProvider>
  );
}
