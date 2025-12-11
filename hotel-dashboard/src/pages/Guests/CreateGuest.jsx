import React, { useState } from "react";
import {
  Paper,
  Typography,
  TextField,
  Button,
  MenuItem,
} from "@mui/material";

export default function CreateGuest() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    idType: "",
    idNumber: "",
  });

  const submit = async () => {
    if (!form.name || !form.phone || !form.idType || !form.idNumber)
      return alert("Please fill all required fields");

    try {
      await api.post("/guests/create", form);
      alert("Guest added successfully!");

      setForm({
        name: "",
        email: "",
        phone: "",
        address: "",
        idType: "",
        idNumber: "",
      });
    } catch (err) {
      alert(err.response?.data?.msg || "Error adding guest");
    }
  };

  return (
    <Paper sx={{ p: 4, background: "linear-gradient(150deg,#0f1754,#1f2837)" }}>
      <Typography variant="h5" sx={{ color: "#00eaff" }}>
        Add New Guest
      </Typography>

      <TextField
        fullWidth
        label="Full Name"
        sx={{ mt: 3 }}
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <TextField
        fullWidth
        label="Email (optional)"
        sx={{ mt: 3 }}
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />

      <TextField
        fullWidth
        label="Phone Number"
        sx={{ mt: 3 }}
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
      />

      <TextField
        fullWidth
        label="Address"
        sx={{ mt: 3 }}
        value={form.address}
        onChange={(e) => setForm({ ...form, address: e.target.value })}
      />

      <TextField
        select
        fullWidth
        label="ID Type"
        sx={{ mt: 3 }}
        value={form.idType}
        onChange={(e) => setForm({ ...form, idType: e.target.value })}
      >
        <MenuItem value="Aadhar Card">Aadhar Card</MenuItem>
        <MenuItem value="Passport">Passport</MenuItem>
        <MenuItem value="Driving License">Driving License</MenuItem>
        <MenuItem value="Voter ID">Voter ID</MenuItem>
      </TextField>

      <TextField
        fullWidth
        label="ID Number"
        sx={{ mt: 3 }}
        value={form.idNumber}
        onChange={(e) => setForm({ ...form, idNumber: e.target.value })}
      />

      <Button
        variant="contained"
        fullWidth
        sx={{ mt: 3 }}
        onClick={submit}
      >
        Add Guest
      </Button>
    </Paper>
  );
}
