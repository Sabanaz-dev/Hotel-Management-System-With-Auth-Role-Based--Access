import React, { useEffect, useState } from "react";
import {
  Paper,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from "@mui/material";

export default function GuestsList() {
  const [guests, setGuests] = useState([]);

  const loadGuests = async () => {
    try {
      const res = await api.get("/guests/all");
      setGuests(res.data.guests);
    } catch (error) {
      alert("Failed to load guests");
    }
  };

  useEffect(() => {
    loadGuests();
  }, []);

  return (
    <Paper sx={{ p: 4, background: "linear-gradient(150deg,#0f1754,#1f2837)" }}>
      <Typography variant="h5" sx={{ color: "#00eaff" }}>
        Guests List
      </Typography>

      <Table sx={{ mt: 3 }}>
        <TableHead>
          <TableRow>
            <TableCell sx={{ color: "#00eaff" }}>Name</TableCell>
            <TableCell sx={{ color: "#00eaff" }}>Phone</TableCell>
            <TableCell sx={{ color: "#00eaff" }}>Email</TableCell>
            <TableCell sx={{ color: "#00eaff" }}>ID Type</TableCell>
            <TableCell sx={{ color: "#00eaff" }}>ID Number</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {guests.map((g) => (
            <TableRow key={g._id}>
              <TableCell>{g.name}</TableCell>
              <TableCell>{g.phone}</TableCell>
              <TableCell>{g.email}</TableCell>
              <TableCell>{g.idType}</TableCell>
              <TableCell>{g.idNumber}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}
