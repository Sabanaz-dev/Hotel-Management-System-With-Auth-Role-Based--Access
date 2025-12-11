import React, { useState } from "react";
import { Box, Typography, TextField, Button } from "@mui/material";
import { useNavigate, Link } from "react-router-dom";


export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // ✅ Correct backend URL (frontend port can be different)
      const res = await fetch("http://localhost:3001/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Login failed");

      // ✅ Store token, role, name in localStorage
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
      localStorage.setItem("name", data.name);

      navigate("/dashboard"); // ✅ Redirect to dashboard after login
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
       backgroundImage: `url(/hotel-bg.jpg)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        color: "#fff",
        textAlign: "center",
        px: 2,
      }}
    >
      <Typography
        variant="h2"
        sx={{
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
          textShadow: "2px 2px 8px rgba(0,0,0,0.7)",
          mb: 2,
        }}
      >
        Welcome Home
      </Typography>

      <Typography
        variant="h5"
        sx={{
          fontFamily: "'Playfair Display', serif",
          fontWeight: 400,
          textShadow: "1px 1px 6px rgba(0,0,0,0.6)",
          mb: 4,
        }}
      >
        Your Suite Awaits
      </Typography>

      <Box
        component="form"
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
          width: "100%",
          maxWidth: "400px",
          backgroundColor: "rgba(0,0,0,0.5)",
          p: 4,
          borderRadius: 2,
        }}
        onSubmit={handleSubmit}
      >
        {error && (
          <Typography sx={{ color: "red", textAlign: "center" }}>{error}</Typography>
        )}

        <TextField
          label="Email"
          variant="filled"
          fullWidth
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          InputProps={{ style: { color: "#fff" } }}
          InputLabelProps={{ style: { color: "#fff" } }}
          required
        />

        <TextField
          label="Password"
          type="password"
          variant="filled"
          fullWidth
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          InputProps={{ style: { color: "#fff" } }}
          InputLabelProps={{ style: { color: "#fff" } }}
          required
        />

        <Button type="submit" variant="contained" color="primary">
          Login
        </Button>
      </Box>

      <Typography sx={{ mt: 2, color: "#fff" }}>
        Don't have an account?{" "}
        <Link to="/settings/signup" style={{ color: "skyblue" }}>
          Sign Up
        </Link>
      </Typography>
    </Box>
  );
}