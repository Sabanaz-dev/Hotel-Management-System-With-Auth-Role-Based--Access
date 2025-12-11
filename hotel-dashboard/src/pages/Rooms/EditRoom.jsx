import React, { useEffect, useState } from "react";
import {
  Paper,
  TextField,
  Button,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";

export default function EditRoom() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    roomNumber: "",
    type: "Room",
    pricePerNight: "",
    pricePerHour: "",
    status: "available",
    images: "",
  });

  // Fetch room by ID
  const fetchRoom = async () => {
    try {
      const res = await api.get(`/rooms/${id}`);
      const room = res.data.room;

      setForm({
        roomNumber: room.roomNumber || "",
        type: room.type || "Room",
        pricePerNight: room.pricePerNight || "",
        pricePerHour: room.pricePerHour || "",
        status: room.status || "available",
        images: room.images ? room.images.join(", ") : "",
      });
    } catch (err) {
      console.error(err);
      alert("Failed to fetch room data");
    }
  };

  useEffect(() => {
    fetchRoom();
  }, [id]);

  // Update room
  const updateRoom = async () => {
    try {
      const payload = {
        ...form,
        images: form.images.split(",").map((img) => img.trim()),
      };

      await api.put(`/rooms/${id}`, payload);
      alert("Room updated successfully!");
      navigate("/rooms"); // redirect to rooms list
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to update room");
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
      <Typography variant="h5" sx={{ color: "#00eaff" }}>
        Edit Room
      </Typography>

      <TextField
        fullWidth
        sx={{ mt: 3 }}
        label="Room Number"
        value={form.roomNumber}
        onChange={(e) => setForm({ ...form, roomNumber: e.target.value })}
      />

      {/* Type Dropdown */}
      <FormControl fullWidth sx={{ mt: 3 }}>
        <InputLabel>Type</InputLabel>
        <Select
          value={form.type}
          label="Type"
          onChange={(e) => setForm({ ...form, type: e.target.value })}
        >
          <MenuItem value="Deluxe">Deluxe</MenuItem>
          <MenuItem value="Luxury">Luxury</MenuItem>
          <MenuItem value="VIP">VIP</MenuItem>
          <MenuItem value="Room">Room</MenuItem>
        </Select>
      </FormControl>

      <TextField
        fullWidth
        sx={{ mt: 3 }}
        label="Price Per Night"
        value={form.pricePerNight}
        onChange={(e) => setForm({ ...form, pricePerNight: e.target.value })}
      />

      <TextField
        fullWidth
        sx={{ mt: 3 }}
        label="Price Per Hour"
        value={form.pricePerHour}
        onChange={(e) => setForm({ ...form, pricePerHour: e.target.value })}
      />

      {/* Status Dropdown */}
      <FormControl fullWidth sx={{ mt: 3 }}>
        <InputLabel>Status</InputLabel>
        <Select
          value={form.status}
          label="Status"
          onChange={(e) => setForm({ ...form, status: e.target.value })}
        >
          <MenuItem value="available">Available</MenuItem>
          <MenuItem value="occupied">Occupied</MenuItem>
          <MenuItem value="cleaning">Cleaning</MenuItem>
          <MenuItem value="maintenance">Maintenance</MenuItem>
        </Select>
      </FormControl>

      <TextField
        fullWidth
        sx={{ mt: 3 }}
        label="Images (comma separated URLs)"
        value={form.images}
        onChange={(e) => setForm({ ...form, images: e.target.value })}
      />

      <Button
        variant="contained"
        fullWidth
        sx={{ mt: 3 }}
        onClick={updateRoom}
      >
        Update Room
      </Button>
    </Paper>
  );
}
