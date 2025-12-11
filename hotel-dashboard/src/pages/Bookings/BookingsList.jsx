import React, { useEffect, useState } from "react";
import { Paper, Typography, Table, TableRow, TableCell, TableHead, TableBody } from "@mui/material";

export default function BookingsList() {
  const [bookings, setBookings] = useState([]);

  const loadBookings = async () => {
    const res = await api.get("/bookings/all");
    setBookings(res.data.bookings);
  };

  useEffect(() => {
    loadBookings();
  }, []);

  return (
    <Paper sx={{ p: 4 , background: "linear-gradient(150deg,#0f1754,#1f2837)" }}>
      <Typography variant="h5"sx={{ p: 2,  color: "#00eaff" }}>
        All Bookings
      </Typography>

      <Table sx={{ mt: 3 , }}>
        <TableHead>
          <TableRow>
            <TableCell sx={{ color: "#00eaff" }}>Guest</TableCell>
            <TableCell sx={{ color: "#00eaff" }}>Room</TableCell>
            <TableCell sx={{ color: "#00eaff" }}>Check-In</TableCell>
            <TableCell sx={{ color: "#00eaff" }}>Check-Out</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {bookings.map((b) => (
            <TableRow key={b._id}>
              <TableCell>{b.guestName}</TableCell>
              <TableCell>{b.roomNumber}</TableCell>
              <TableCell>{b.checkIn}</TableCell>
              <TableCell>{b.checkOut}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}
