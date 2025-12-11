import React, { useState } from "react";
import {
  Paper,
  TextField,
  Button,
  Typography,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Alert,
  Stack
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function CreateRoom() {
  const apiUrl = "http://localhost:3001"; // Replace with your backend URL
  const navigate = useNavigate();

  const [form, setForm] = useState({
    roomNumber: "",
    type: "Room",
    pricePerNight: "",
    pricePerHour: "",
    status: "available",
    images: "",
  });

  const [alert, setAlert] = useState({
    success: true,
    message: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const submit = async () => {
    try {
      const token = localStorage.getItem("token");
      const payload = {
        ...form,
        images: form.images.split(",").map((img) => img.trim()), // convert string → array
      };

      const res = await axios.post(`${apiUrl}/rooms`, payload, {
        headers: { authorization: token },
      });

      if (res.data.success) {
        setAlert({ success: true, message: "Room created successfully!" });
        setForm({
          roomNumber: "",
          type: "Room",
          pricePerNight: "",
          pricePerHour: "",
          status: "available",
          images: "",
        });

        // Navigate to rooms list after success
        navigate("/rooms");
      } else {
        setAlert({ success: false, message: res.data.message });
      }
    } catch (err) {
      setAlert({
        success: false,
        message: err.response?.data?.message || "Failed to create room",
      });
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
      <Stack spacing={2}>
        <Typography variant="h5" sx={{ color: "#00eaff" }}>
          Create New Room
        </Typography>

        {alert.message && (
          <Alert severity={alert.success ? "success" : "error"}>
            {alert.message}
          </Alert>
        )}

        {/* Room Number */}
        <TextField
          fullWidth
          sx={{ mt: 1 }}
          label="Room Number"
          name="roomNumber"
          value={form.roomNumber}
          onChange={handleInputChange}
        />

        {/* Type Dropdown */}
        <FormControl fullWidth sx={{ mt: 1 }}>
          <InputLabel>Type</InputLabel>
          <Select
            name="type"
            value={form.type}
            label="Type"
            onChange={handleInputChange}
          >
            <MenuItem value="Room">Room</MenuItem>
            <MenuItem value="Deluxe">Deluxe</MenuItem>
            <MenuItem value="Luxury">Luxury</MenuItem>
            <MenuItem value="VIP">VIP</MenuItem>
          </Select>
        </FormControl>

        {/* Price Per Night */}
        <TextField
          fullWidth
          sx={{ mt: 1 }}
          label="Price Per Night"
          name="pricePerNight"
          value={form.pricePerNight}
          onChange={handleInputChange}
        />

        {/* Price Per Hour */}
        <TextField
          fullWidth
          sx={{ mt: 1 }}
          label="Price Per Hour"
          name="pricePerHour"
          value={form.pricePerHour}
          onChange={handleInputChange}
        />

        {/* Status Dropdown */}
        <FormControl fullWidth sx={{ mt: 1 }}>
          <InputLabel>Status</InputLabel>
          <Select
            name="status"
            value={form.status}
            label="Status"
            onChange={handleInputChange}
          >
            <MenuItem value="available">Available</MenuItem>
            <MenuItem value="occupied">Occupied</MenuItem>
            <MenuItem value="cleaning">Cleaning</MenuItem>
            <MenuItem value="maintenance">Maintenance</MenuItem>
          </Select>
        </FormControl>

        {/* Images */}
        <TextField
          fullWidth
          sx={{ mt: 1 }}
          label="Images (comma separated URLs)"
          name="images"
          value={form.images}
          onChange={handleInputChange}
        />

        {/* Submit Button */}
        <Button
          variant="contained"
          fullWidth
          sx={{ mt: 2 }}
          onClick={submit}
        >
          Create Room
        </Button>
      </Stack>
    </Paper>
  );
}
