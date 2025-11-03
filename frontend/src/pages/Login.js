import React, { useState } from 'react';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loggedInUser, setLoggedInUser] = useState(null);

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      setLoggedInUser(email);
      alert(`Login successful for ${email}`);
      setEmail('');
      setPassword('');
    }
  };

  const handleLogout = () => {
    setLoggedInUser(null);
    alert('User removed successfully');
  };

  return (
    <div style={{
      background: "linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)",
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center"
    }}>
      <form onSubmit={handleLogin} style={{
        background: "#fff",
        padding: "40px",
        borderRadius: "15px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
        width: "350px",
        textAlign: "center"
      }}>
        <h2 style={{ marginBottom: "25px" }}>
          {loggedInUser ? "Welcome" : "Login"}
        </h2>

        {loggedInUser ? (
          <>
            <p style={{ marginBottom: "20px" }}>Logged in as: <b>{loggedInUser}</b></p>
            <button type="button" onClick={handleLogout} style={{
              width: "100%", padding: "10px", background: "#d32f2f",
              color: "#fff", border: "none", borderRadius: "8px"
            }}>
              Remove User
            </button>
          </>
        ) : (
          <>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                width: "100%", padding: "10px",
                marginBottom: "15px", borderRadius: "6px",
                border: "1px solid #ccc"
              }}
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                width: "100%", padding: "10px",
                marginBottom: "20px", borderRadius: "6px",
                border: "1px solid #ccc"
              }}
            />
            <button type="submit" style={{
              width: "100%", padding: "10px", background: "#1976d2",
              color: "#fff", border: "none", borderRadius: "8px"
            }}>
              Login
            </button>
          </>
        )}
      </form>
    </div>
  );
}

export default Login;
