import React, { useState } from "react";
import { Paper, TextField, Button, Typography } from "@mui/material";

export default function AddStaff() {
  const [staff, setStaff] = useState({
    name: "",
    email: "",
    phone: "",
    role: "",
    salary: "",
    shift: "Morning",
    address: "",
    imageUrl: "",
  });

  const handleSubmit = async () => {
    try {
      await api.post("/staff/create", staff);
      alert("Staff Added Successfully!");

      setStaff({
        name: "",
        email: "",
        phone: "",
        role: "",
        salary: "",
        shift: "Morning",
        address: "",
        imageUrl: "",
      });
    } catch (err) {
      console.error(err);
      alert("Error adding staff");
    }
  };

  return (
    <Paper sx={{ p: 4, background: "linear-gradient(150deg,#0f1754,#1f2837)", color: "white" }}>
      <Typography variant="h5" sx={{ color: "#00eaff", mb: 3 }}>
        Add Staff
      </Typography>

      <TextField
        fullWidth
        label="Name"
        sx={{ mt: 2 }}
        value={staff.name}
        onChange={(e) => setStaff({ ...staff, name: e.target.value })}
      />

      <TextField
        fullWidth
        label="Email"
        sx={{ mt: 2 }}
        value={staff.email}
        onChange={(e) => setStaff({ ...staff, email: e.target.value })}
      />

      <TextField
        fullWidth
        label="Phone"
        sx={{ mt: 2 }}
        value={staff.phone}
        onChange={(e) => setStaff({ ...staff, phone: e.target.value })}
      />

      <TextField
        fullWidth
        label="Role"
        sx={{ mt: 2 }}
        placeholder="Manager, Chef, Waiter..."
        value={staff.role}
        onChange={(e) => setStaff({ ...staff, role: e.target.value })}
      />

      <TextField
        fullWidth
        label="Salary"
        sx={{ mt: 2 }}
        type="number"
        value={staff.salary}
        onChange={(e) => setStaff({ ...staff, salary: e.target.value })}
      />

      <TextField
        fullWidth
        label="Shift"
        sx={{ mt: 2 }}
        placeholder="Morning / Evening / Night"
        value={staff.shift}
        onChange={(e) => setStaff({ ...staff, shift: e.target.value })}
      />

      <TextField
        fullWidth
        label="Address"
        sx={{ mt: 2 }}
        value={staff.address}
        onChange={(e) => setStaff({ ...staff, address: e.target.value })}
      />

      <TextField
        fullWidth
        label="Image URL"
        sx={{ mt: 2 }}
        value={staff.imageUrl}
        onChange={(e) => setStaff({ ...staff, imageUrl: e.target.value })}
      />

      <Button
        variant="contained"
        fullWidth
        sx={{ mt: 3 }}
        onClick={handleSubmit}
      >
        Add Staff
      </Button>
    </Paper>
  );
}
