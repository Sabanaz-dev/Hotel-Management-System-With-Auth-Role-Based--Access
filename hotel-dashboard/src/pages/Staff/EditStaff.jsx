import React, { useState, useEffect } from "react";
import { Paper, TextField, Button, Typography } from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";

export default function EditStaff() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    role: "",
    salary: "",
    shift: "",
    address: "",
    status: "",
    imageUrl: "",
  });

  // Fetch staff by ID
  const fetchStaff = async () => {
    try {
      const res = await api.get(`/staff/${id}`);
      setForm(res.data.staff);
    } catch (err) {
      console.error(err);
      alert("Failed to load staff data");
    }
  };

  useEffect(() => {
    fetchStaff();
  }, []);

  const updateStaff = async () => {
    try {
      await api.put(`/staff/${id}`, form);
      alert("Staff updated successfully!");
      navigate("/staff");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || "Update failed");
    }
  };

  return (
    <Paper
      sx={{
        p: 4,
        background: "linear-gradient(150deg,#0f1754,#1f2837)",
        color: "white",
      }}
    >
      <Typography variant="h5" sx={{ color: "#00eaff", mb: 3 }}>
        Edit Staff Member
      </Typography>

      <TextField
        fullWidth
        sx={{ mt: 2 }}
        label="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <TextField
        fullWidth
        sx={{ mt: 2 }}
        label="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />

      <TextField
        fullWidth
        sx={{ mt: 2 }}
        label="Phone"
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
      />

      <TextField
        fullWidth
        sx={{ mt: 2 }}
        label="Role"
        value={form.role}
        onChange={(e) => setForm({ ...form, role: e.target.value })}
      />

      <TextField
        fullWidth
        sx={{ mt: 2 }}
        type="number"
        label="Salary"
        value={form.salary}
        onChange={(e) => setForm({ ...form, salary: e.target.value })}
      />

      <TextField
        fullWidth
        sx={{ mt: 2 }}
        label="Shift"
        value={form.shift}
        onChange={(e) => setForm({ ...form, shift: e.target.value })}
      />

      <TextField
        fullWidth
        sx={{ mt: 2 }}
        label="Status"
        value={form.status}
        onChange={(e) => setForm({ ...form, status: e.target.value })}
      />

      <TextField
        fullWidth
        sx={{ mt: 2 }}
        label="Address"
        value={form.address}
        onChange={(e) => setForm({ ...form, address: e.target.value })}
      />

      <TextField
        fullWidth
        sx={{ mt: 2 }}
        label="Image URL"
        value={form.imageUrl}
        onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
      />

      <Button
        variant="contained"
        sx={{ mt: 3 }}
        fullWidth
        onClick={updateStaff}
      >
        Update Staff
      </Button>
    </Paper>
  );
}
