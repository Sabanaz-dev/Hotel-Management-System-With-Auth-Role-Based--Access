import React from "react";
import {
  Grid,
  Typography,
  Box,
  CircularProgress,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText
} from "@mui/material";

import StatCard from "../../components/common/StatCard";
import GlassCard from "../../components/common/GlassCard";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

const stats = [
  { title: "Total Rooms", value: 120, accent: "#00ffff" },
  { title: "Occupied", value: 78, accent: "#ff00ff" },
  { title: "Available", value: 42, accent: "#00ff00" },
  { title: "Pending Check-ins", value: 15, accent: "#ff9900" },
];

const bookings = [
  { date: "Mon", value: 20 },
  { date: "Tue", value: 35 },
  { date: "Wed", value: 28 },
  { date: "Thu", value: 45 },
  { date: "Fri", value: 60 },
  { date: "Sat", value: 48 },
  { date: "Sun", value: 30 },
];

const roomTypes = [
  { type: "Deluxe", count: 35 },
  { type: "Suite", count: 20 },
  { type: "Standard", count: 50 },
  { type: "Executive", count: 15 },
];

const staffOnDuty = [
  { name: "Ayesha Khan", role: "Receptionist" },
  { name: "Ali Raza", role: "Manager" },
  { name: "Sana Malik", role: "Room Service" },
  { name: "Bilal Ahmed", role: "Chef" },
];

const latestBookings = [
  { guest: "John Doe", room: "Deluxe 201", amount: "$120" },
  { guest: "Anna Smith", room: "Suite 305", amount: "$240" },
  { guest: "Ahmed Ali", room: "Standard 110", amount: "$75" },
  { guest: "Mehwish", room: "Executive 404", amount: "$180" },
];

export default function Dashboard() {
  return (
    <Box sx={{ px: 1 }}>

      {/* HEADER */}
      <Typography
        variant="h4"
        sx={{
          mb: 3,
          fontWeight: "bold",
          color: "#00ffff",
          textShadow: "0 0 10px #00ffff",
        }}
      >
        Dashboard Overview
      </Typography>

      <Grid container spacing={3}>

        {/* === STATS CARDS === */}
        {stats.map((s, i) => (
          <Grid item xs={12} sm={6} md={3} key={i}>
            <StatCard title={s.title} value={s.value} accent={s.accent} />
          </Grid>
        ))}

        {/* === TODAY'S SUMMARY === */}
        <Grid item xs={12} md={4}>
          <GlassCard sx={{ border: "1px solid #00ffff30" }}>
            <Typography
              variant="h6"
              sx={{ color: "#00ffff", mb: 2, fontWeight: 600 }}
            >
              Today's Summary
            </Typography>

            <Typography sx={{ color: "#00ffff" }}>
              ✔ Check-ins Today: <b>18</b>
            </Typography>
            <Typography sx={{ color: "#ff00ff", mt: 1 }}>
              ✔ Check-outs Today: <b>13</b>
            </Typography>
            <Typography sx={{ color: "#00ff00", mt: 1 }}>
              ✔ New Guests Registered: <b>9</b>
            </Typography>
          </GlassCard>
        </Grid>

        {/* === OCCUPANCY PROGRESS === */}
        <Grid item xs={12} md={4}>
          <GlassCard sx={{ textAlign: "center", border: "1px solid #00fff020" }}>
            <Typography
              variant="h6"
              sx={{
                mb: 2,
                color: "#00ffff",
                textShadow: "0 0 5px #00ffff",
                fontWeight: 600,
              }}
            >
              Occupancy Rate
            </Typography>

            <Box sx={{ position: "relative", display: "inline-flex" }}>
              <CircularProgress
                variant="determinate"
                value={78}
                size={120}
                thickness={4}
                sx={{ color: "#00ffff" }}
              />
              <Box
                sx={{
                  top: 0,
                  left: 0,
                  bottom: 0,
                  right: 0,
                  position: "absolute",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#00ffff",
                  fontSize: "20px",
                }}
              >
                78%
              </Box>
            </Box>
          </GlassCard>
        </Grid>

        {/* === POPULAR ROOM TYPES === */}
        <Grid item xs={12} md={4}>
          <GlassCard sx={{ border: "1px solid #00ff0030" }}>
            <Typography
              variant="h6"
              sx={{ color: "#00ff00", mb: 2, fontWeight: 600 }}
            >
              Popular Room Types
            </Typography>

            {roomTypes.map((rt, i) => (
              <Typography key={i} sx={{ color: "#00ff00", mb: 0.5 }}>
                • {rt.type} — {rt.count} rooms booked
              </Typography>
            ))}
          </GlassCard>
        </Grid>

        {/* === BOOKINGS LINE CHART === */}
        <Grid item xs={12} md={6}>
          <GlassCard>
            <Typography
              variant="h6"
              mb={2}
              sx={{
                color: "#00ffff",
                textShadow: "0 0 5px #00ffff",
                fontWeight: 600,
              }}
            >
              📈 Bookings (Last 7 Days)
            </Typography>

            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={bookings}>
                <XAxis dataKey="date" stroke="#00ffff" tick={{ fill: "#00ffff" }} />
                <YAxis stroke="#00ffff" tick={{ fill: "#00ffff" }} />
                <Tooltip
                  contentStyle={{
                    background: "#0f172a",
                    border: "1px solid #00ffff80",
                    borderRadius: 8,
                    color: "#00ffff",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#ff00ff"
                  strokeWidth={4}
                  dot={{ r: 6, stroke: "#ff00ff", strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </GlassCard>
        </Grid>

        {/* === REVENUE BAR CHART === */}
        <Grid item xs={12} md={6}>
          <GlassCard>
            <Typography
              variant="h6"
              mb={2}
              sx={{
                color: "#00ff00",
                textShadow: "0 0 5px #00ff00",
                fontWeight: 600,
              }}
            >
              💰 Revenue (Weekly)
            </Typography>

            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={bookings}>
                <XAxis dataKey="date" stroke="#00ff00" tick={{ fill: "#00ff00" }} />
                <YAxis stroke="#00ff00" tick={{ fill: "#00ff00" }} />
                <Tooltip
                  contentStyle={{
                    background: "#0f172a",
                    border: "1px solid #00ff0080",
                    borderRadius: 8,
                    color: "#00ff00",
                  }}
                  cursor={{ fill: "#00ff0010" }}
                />
                <Bar dataKey="value" fill="#00ff00" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </GlassCard>
        </Grid>

        {/* === STAFF ON DUTY === */}
        <Grid item xs={12} md={6}>
          <GlassCard sx={{ border: "1px solid #00ffff20" }}>
            <Typography
              variant="h6"
              mb={2}
              sx={{ color: "#00ffff", fontWeight: 600 }}
            >
              Staff on Duty
            </Typography>

            <List>
              {staffOnDuty.map((s, i) => (
                <ListItem key={i}>
                  <ListItemAvatar>
                    <Avatar sx={{ bgcolor: "#00ffff30", color: "#00ffff" }}>
                      {s.name[0]}
                    </Avatar>
                  </ListItemAvatar>

                  <ListItemText
                    primary={s.name}
                    secondary={s.role}
                    primaryTypographyProps={{ color: "#00ffff" }}
                    secondaryTypographyProps={{ color: "#00ffff90" }}
                  />
                </ListItem>
              ))}
            </List>
          </GlassCard>
        </Grid>

        {/* === LATEST BOOKINGS TABLE === */}
        <Grid item xs={12} md={6}>
          <GlassCard sx={{ border: "1px solid #ff00ff30" }}>
            <Typography
              variant="h6"
              mb={2}
              sx={{ color: "#ff00ff", fontWeight: 600 }}
            >
              Latest Bookings
            </Typography>

            {latestBookings.map((b, i) => (
              <Box
                key={i}
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  color: "#ff00ff",
                  mb: 1,
                  borderBottom: "1px solid #ff00ff30",
                  pb: 1,
                }}
              >
                <span>{b.guest}</span>
                <span>{b.room}</span>
                <b>{b.amount}</b>
              </Box>
            ))}
          </GlassCard>
        </Grid>
      </Grid>
    </Box>
  );
}
