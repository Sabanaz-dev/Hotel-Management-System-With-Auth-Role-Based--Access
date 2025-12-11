import React, { useEffect, useState } from "react";
import {
  Paper,
  Typography,
  TextField,
  Button,
  MenuItem,
  Box,
} from "@mui/material";

export default function CreateBooking() {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState({
    guestName: "",
    roomId: "",
    checkIn: "",
    checkOut: "",
  });

  // Load Rooms
  const loadRooms = async () => {
    try {
      const res = await api.get("/rooms/all");
      setRooms(res.data.rooms);
    } catch (error) {
      alert("Failed to load rooms");
    }
  };

  useEffect(() => {
    loadRooms();
  }, []);

  const submit = async () => {
    if (!form.guestName || !form.roomId || !form.checkIn || !form.checkOut) {
      return alert("Please fill all fields");
    }

    try {
      await api.post("/bookings/create", form);
      alert("Booking created successfully!");

      // Reset form
      setForm({ guestName: "", roomId: "", checkIn: "", checkOut: "" });
    } catch (err) {
      alert(err.response?.data?.msg || "Error creating booking");
    }
  };

  return (
    <Paper sx={{ p: 4,  background: "linear-gradient(150deg,#0f1754,#1f2837)", }}>
      <Typography variant="h5" sx={{  p: 2,  color: "#00eaff" }}>
        Create Booking
      </Typography>

      {/* Guest Name */}
      <TextField
        fullWidth
        label="Guest Name"
        sx={{ mt: 3 , }}
        value={form.guestName}
        onChange={(e) => setForm({ ...form, guestName: e.target.value })}
      />

      {/* Room Select */}
      <TextField
        select
        fullWidth
        label="Select Room"
        sx={{ mt: 3 }}
        value={form.roomId}
        onChange={(e) => setForm({ ...form, roomId: e.target.value })}
      >
        {rooms.map((room) => (
          <MenuItem key={room._id} value={room._id}>
            Room {room.roomNumber} — {room.type}
          </MenuItem>
        ))}
      </TextField>

      {/* Check-In */}
      <TextField
        fullWidth
        type="date"
        label="Check-In Date"
        sx={{ mt: 3 }}
        InputLabelProps={{ shrink: true }}
        value={form.checkIn}
        onChange={(e) => setForm({ ...form, checkIn: e.target.value })}
      />

      {/* Check-Out */}
      <TextField
        fullWidth
        type="date"
        label="Check-Out Date"
        sx={{ mt: 3 }}
        InputLabelProps={{ shrink: true }}
        value={form.checkOut}
        onChange={(e) => setForm({ ...form, checkOut: e.target.value })}
      />

      {/* Submit */}
      <Button
        variant="contained"
        fullWidth
        sx={{ mt: 3 }}
        onClick={submit}
      >
        Create Booking
      </Button>
    </Paper>
  );
}
