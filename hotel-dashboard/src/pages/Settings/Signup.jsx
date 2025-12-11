import React, { useState } from "react";
import { Box, Typography, TextField, Button, MenuItem } from "@mui/material";
import { useNavigate, Link } from "react-router-dom";
import { BabyChangingStation } from "@mui/icons-material";


export default function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Receptionist"); // default role
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // ✅ Correct backend URL
      const res = await fetch("http://localhost:3001/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Signup failed");

      // ✅ Store token, role, name
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
      localStorage.setItem("name", data.name);

      navigate("/dashboard"); // ✅ Redirect after signup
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
        Create Account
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
        Join our Hotel Management System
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
         label="Name"
         variant="filled"
         fullWidth
         value={name}
         onChange={(e) => setName(e.target.value)}
         InputProps={{ style: { color: "#fff" } }}
         InputLabelProps={{ style: { color: "#fff" } }}
         required
         autoComplete="off"
        />

        <TextField
          label="Email"
          variant="filled"
          fullWidth
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          InputProps={{ style: { color: "#fff" } }}
          InputLabelProps={{ style: { color: "#fff" } }}
          required
          autoComplete="email"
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
        autoComplete="new-password"
       />

        <TextField
         select
         label="Role"
         variant="filled"
         fullWidth
         value={role}
         onChange={(e) => setRole(e.target.value)}
         InputProps={{ style: { color: "#fff" } }}
         InputLabelProps={{ style: {color: "#fff" } }}
         SelectProps={{
          MenuProps:{
            PaperProps:{
              sx:{
                backgroundColor:"rgba(0,0,0,0.85)" ,// dropdown background
                color:"#fff" , //dropdown text
              }
            }
          }
         }}
         helperText="Select role"
        >
          <MenuItem value="Admin">Admin</MenuItem>
          <MenuItem value="Manager">Manager</MenuItem>
          <MenuItem value="Receptionist">Receptionist</MenuItem>
          <MenuItem value="Housekeeping">Housekeeping</MenuItem>
        </TextField>
        <Button type="submit" variant="contained" color="primary">
          Sign Up
        </Button>
      </Box>

      <Typography sx={{ mt: 2, color: "#fff" }}>
        Already have an account?{" "}
        <Link to="/settings/login" style={{ color: "skyblue" }}>
          Login
        </Link>
      </Typography>
    </Box>
  );
}