import React, { useState } from 'react';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    alert(`Login successful for ${email}`);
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
        width: "350px"
      }}>
        <h2 style={{ textAlign: "center", marginBottom: "25px" }}>Login</h2>
        <input type="email" placeholder="Email" value={email}
          onChange={(e) => setEmail(e.target.value)} required
          style={{ width: "100%", padding: "10px", marginBottom: "15px" }} />
        <input type="password" placeholder="Password" value={password}
          onChange={(e) => setPassword(e.target.value)} required
          style={{ width: "100%", padding: "10px", marginBottom: "20px" }} />
        <button type="submit" style={{
          width: "100%", padding: "10px", background: "#1976d2",
          color: "#fff", border: "none", borderRadius: "8px"
        }}>Login</button>
      </form>
    </div>
  );
}

export default Login;
