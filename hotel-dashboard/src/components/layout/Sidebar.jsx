import React, { useState } from "react";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Typography,
  Collapse,
} from "@mui/material";

import {
  Dashboard,
  MeetingRoom,
  EventAvailable,
  People,
  CleaningServices,
  Assessment,
  Settings,
  ExpandMore,
  ExpandLess,
  AddCircle,
  ListAlt,
  PersonAdd,
} from "@mui/icons-material";

import { Link } from "react-router-dom";

export default function Sidebar() {
  const [openRooms, setOpenRooms] = useState(false);
  const [openBookings, setOpenBookings] = useState(false);
  const [openGuests, setOpenGuests] = useState(false);
  const [openStaff, setOpenStaff] = useState(false);

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 260,
        [`& .MuiDrawer-paper`]: {
          width: 260,
          background: "linear-gradient(180deg,#0f1724,#1f2937)",
          color: "#00ffff",
          borderRight: "2px solid #00ffff20",
        },
      }}
    >
      <Box p={2} textAlign="center">
        <Typography variant="h5" sx={{ fontWeight: "bold", color: "#00ffff" }}>
          Hotel Management
        </Typography>
      </Box>

      <List>

        {/* Dashboard */}
        <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
          <ListItemButton sx={{ "&:hover": { background: "#00ffff10" } }}>
            <ListItemIcon sx={{ color: "#00ffff" }}>
              <Dashboard />
            </ListItemIcon>
            <ListItemText primary="Dashboard" />
          </ListItemButton>
        </Link>

        {/* ROOMS DROPDOWN */}
        <ListItemButton onClick={() => setOpenRooms(!openRooms)}>
          <ListItemIcon sx={{ color: "#00ffff" }}>
            <MeetingRoom />
          </ListItemIcon>
          <ListItemText primary="Rooms" />
          {openRooms ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>

        <Collapse in={openRooms} timeout="auto" unmountOnExit>
          <List sx={{ pl: 4 }}>

            <Link to="/rooms" style={{ textDecoration: "none", color: "inherit" }}>
              <ListItemButton sx={{ "&:hover": { background: "#00ffff10" } }}>
                <ListItemIcon sx={{ color: "#00ffff" }}>
                  <ListAlt />
                </ListItemIcon>
                <ListItemText primary="Room List" />
              </ListItemButton>
            </Link>

            <Link to="/rooms/create" style={{ textDecoration: "none", color: "inherit" }}>
              <ListItemButton sx={{ "&:hover": { background: "#00ffff10" } }}>
                <ListItemIcon sx={{ color: "#00ffff" }}>
                  <AddCircle />
                </ListItemIcon>
                <ListItemText primary="Create Room" />
              </ListItemButton>
            </Link>

          </List>
        </Collapse>

        {/* BOOKINGS DROPDOWN */}
        <ListItemButton onClick={() => setOpenBookings(!openBookings)}>
          <ListItemIcon sx={{ color: "#00ffff" }}>
            <EventAvailable />
          </ListItemIcon>
          <ListItemText primary="Bookings" />
          {openBookings ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>

        <Collapse in={openBookings} timeout="auto" unmountOnExit>
          <List sx={{ pl: 4 }}>

            <Link to="/bookings" style={{ textDecoration: "none", color: "inherit" }}>
              <ListItemButton sx={{ "&:hover": { background: "#00ffff10" } }}>
                <ListItemIcon sx={{ color: "#00ffff" }}>
                  <ListAlt />
                </ListItemIcon>
                <ListItemText primary="Booking List" />
              </ListItemButton>
            </Link>

            <Link to="/bookings/create" style={{ textDecoration: "none", color: "inherit" }}>
              <ListItemButton sx={{ "&:hover": { background: "#00ffff10" } }}>
                <ListItemIcon sx={{ color: "#00ffff" }}>
                  <AddCircle />
                </ListItemIcon>
                <ListItemText primary="Create Booking" />
              </ListItemButton>
            </Link>

          </List>
        </Collapse>

        {/* GUESTS DROPDOWN */}
        <ListItemButton onClick={() => setOpenGuests(!openGuests)}>
          <ListItemIcon sx={{ color: "#00ffff" }}>
            <People />
          </ListItemIcon>
          <ListItemText primary="Guests" />
          {openGuests ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>

        <Collapse in={openGuests} timeout="auto" unmountOnExit>
          <List sx={{ pl: 4 }}>

            <Link to="/guests" style={{ textDecoration: "none", color: "inherit" }}>
              <ListItemButton sx={{ "&:hover": { background: "#00ffff10" } }}>
                <ListItemIcon sx={{ color: "#00ffff" }}>
                  <ListAlt />
                </ListItemIcon>
                <ListItemText primary="Guest List" />
              </ListItemButton>
            </Link>

            <Link to="/guests/create" style={{ textDecoration: "none", color: "inherit" }}>
              <ListItemButton sx={{ "&:hover": { background: "#00ffff10" } }}>
                <ListItemIcon sx={{ color: "#00ffff" }}>
                  <PersonAdd />
                </ListItemIcon>
                <ListItemText primary="Add Guest" />
              </ListItemButton>
            </Link>

          </List>
        </Collapse>

        {/* STAFF DROPDOWN */}
        <ListItemButton onClick={() => setOpenStaff(!openStaff)}>
          <ListItemIcon sx={{ color: "#00ffff" }}>
            <CleaningServices />
          </ListItemIcon>
          <ListItemText primary="Staff" />
          {openStaff ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>

        <Collapse in={openStaff} timeout="auto" unmountOnExit>
          <List sx={{ pl: 4 }}>

            <Link to="/staff" style={{ textDecoration: "none", color: "inherit" }}>
              <ListItemButton sx={{ "&:hover": { background: "#00ffff10" } }}>
                <ListItemIcon sx={{ color: "#00ffff" }}>
                  <ListAlt />
                </ListItemIcon>
                <ListItemText primary="Staff List" />
              </ListItemButton>
            </Link>

            <Link to="/staff/create" style={{ textDecoration: "none", color: "inherit" }}>
              <ListItemButton sx={{ "&:hover": { background: "#00ffff10" } }}>
                <ListItemIcon sx={{ color: "#00ffff" }}>
                  <AddCircle />
                </ListItemIcon>
                <ListItemText primary="Add Staff" />
              </ListItemButton>
            </Link>

          </List>
        </Collapse>

        {/* REPORTS */}
        <Link to="/reports" style={{ textDecoration: "none", color: "inherit" }}>
          <ListItemButton sx={{ "&:hover": { background: "#00ffff10" } }}>
            <ListItemIcon sx={{ color: "#00ffff" }}>
              <Assessment />
            </ListItemIcon>
            <ListItemText primary="Reports" />
          </ListItemButton>
        </Link>

        {/* SETTINGS */}
        <Link to="/settings" style={{ textDecoration: "none", color: "inherit" }}>
          <ListItemButton sx={{ "&:hover": { background: "#00ffff10" } }}>
            <ListItemIcon sx={{ color: "#00ffff" }}>
              <Settings />
            </ListItemIcon>
            <ListItemText primary="Settings" />
          </ListItemButton>
        </Link>
        <Collapse in={openGuests} timeout="auto" unmountOnExit>
          <List sx={{ pl: 4 }}>

            <Link to="/settings/Login" style={{ textDecoration: "none", color: "inherit" }}>
              <ListItemButton sx={{ "&:hover": { background: "#00ffff10" } }}>
                <ListItemIcon sx={{ color: "#00ffff" }}>
                  <ListAlt />
                </ListItemIcon>
                <ListItemText primary="Login" />
              </ListItemButton>
            </Link>

            <Link to="/settings/Logout" style={{ textDecoration: "none", color: "inherit" }}>
              <ListItemButton sx={{ "&:hover": { background: "#00ffff10" } }}>
                <ListItemIcon sx={{ color: "#00ffff" }}>
                  <PersonAdd />
                </ListItemIcon>
                <ListItemText primary="Logout" />
              </ListItemButton>
            </Link>
            <Link to="/settings/Profile" style={{ textDecoration: "none", color: "inherit" }}>
              <ListItemButton sx={{ "&:hover": { background: "#00ffff10" } }}>
                <ListItemIcon sx={{ color: "#00ffff" }}>
                  <PersonAdd />
                </ListItemIcon>
                <ListItemText primary="Profile" />
              </ListItemButton>
            </Link>

          </List>
        </Collapse>

      
      </List>
    </Drawer>
  );
}
