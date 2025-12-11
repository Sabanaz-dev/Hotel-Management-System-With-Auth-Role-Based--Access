import React from "react";
import { Paper, Typography, Box } from "@mui/material";

export default function Reports() {
  return (
    <Paper sx={{ p: 4 , background: "linear-gradient(150deg,#0f1754,#1f2837)"}}>
      <Typography variant="h4" sx={{ color: "#00eaff", mb: 2 }}>
        Hotel Reports
      </Typography>

      <Box sx={{ mt: 3, color: "#b2ecff" }}>
        <Typography variant="h6">📊 Daily Guests Report</Typography>
        <Typography variant="body1" sx={{ mt: 1 }}>
          Guests checked-in today, checked-out today, and ongoing stays.
        </Typography>

        <Typography variant="h6" sx={{ mt: 4 }}>
          💰 Revenue Report
        </Typography>
        <Typography variant="body1" sx={{ mt: 1 }}>
          Total collection today, weekly revenue graph, monthly summary.
        </Typography>

        <Typography variant="h6" sx={{ mt: 4 }}>
          🏨 Room Occupancy Report
        </Typography>
        <Typography variant="body1" sx={{ mt: 1 }}>
          Available rooms, occupied rooms, maintenance rooms.
        </Typography>

        <Typography variant="h6" sx={{ mt: 4 }}>
          📅 Booking Report
        </Typography>
        <Typography variant="body1" sx={{ mt: 1 }}>
          Upcoming bookings, cancellations, completed stays.
        </Typography>
      </Box>
    </Paper>
  );
}
