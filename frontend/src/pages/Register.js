import React, { useState } from 'react';

function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleRegister = (e) => {
    e.preventDefault();
    alert(`Registered successfully, welcome ${form.name}`);
  };

  return (
    <div style={{
      background: "linear-gradient(135deg, #f6d365 0%, #fda085 100%)",
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center"
    }}>
      <form onSubmit={handleRegister} style={{
        background: "#fff",
        padding: "40px",
        borderRadius: "15px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
        width: "350px"
      }}>
        <h2 style={{ textAlign: "center", marginBottom: "25px" }}>Register</h2>
        <input type="text" name="name" placeholder="Name" onChange={handleChange} required
          style={{ width: "100%", padding: "10px", marginBottom: "15px" }} />
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required
          style={{ width: "100%", padding: "10px", marginBottom: "15px" }} />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required
          style={{ width: "100%", padding: "10px", marginBottom: "20px" }} />
        <button type="submit" style={{
          width: "100%", padding: "10px", background: "#1976d2",
          color: "#fff", border: "none", borderRadius: "8px"
        }}>Register</button>
      </form>
    </div>
  );
}

export default Register;
