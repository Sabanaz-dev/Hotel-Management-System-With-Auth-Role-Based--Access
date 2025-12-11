// src/router/AppRouter.jsx
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import LayoutWrapper from "../components/layout/LayoutWrapper";

// Pages
import Dashboard from "../pages/Dashboard/Dashboard";
import RoomsList from "../pages/Rooms/RoomsList";
import CreateRoom from "../pages/Rooms/CreateRoom";
import EditRoom from "../pages/Rooms/EditRoom";

import StaffList from "../pages/Staff/StaffList";
import AddStaff from "../pages/Staff/AddStaff";
import EditStaff from "../pages/Staff/EditStaff";

import BookingsList from "../pages/Bookings/BookingsList";
import CreateBooking from "../pages/Bookings/CreateBooking";

import GuestsList from "../pages/Guests/GuestsList";
import CreateGuest from "../pages/Guests/CreateGuest";

import Reports from "../pages/Reports/Reports";
import Settings from "../pages/Settings/Settings";
import Profile from "../pages/Settings/Profile";
import Logout from "../pages/Settings/Logout";

import Login from "../pages/Settings/Login";
import Signup from "../pages/Settings/Signup";

// ====================
// ProtectedRoute Component
// ====================
const ProtectedRoute = ({ element, allowedRoles }) => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role"); // store role on login

  if (!token) return <Navigate to="/settings/login" />; // Not logged in
  if (allowedRoles && !allowedRoles.includes(role)) return <Navigate to="/dashboard" />; // Role not allowed

  return element;
};

// ====================
// AppRouter
// ====================
export default function AppRouter() {
  return (
    <Routes>
      {/* Dashboard */}
      <Route
        path="/"
        element={
          <ProtectedRoute
            element={<LayoutWrapper><Dashboard /></LayoutWrapper>}
          />
        }
      />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute
            element={<LayoutWrapper><Dashboard /></LayoutWrapper>}
          />
        }
      />

      {/* Rooms */}
      <Route
        path="/rooms"
        element={
          <ProtectedRoute
            allowedRoles={["Admin", "Manager"]}
            element={<LayoutWrapper><RoomsList /></LayoutWrapper>}
          />
        }
      />
      <Route
        path="/rooms/create"
        element={
          <ProtectedRoute
            allowedRoles={["Admin", "Manager"]}
            element={<LayoutWrapper><CreateRoom /></LayoutWrapper>}
          />
        }
      />
      <Route
        path="/rooms/edit/:id"
        element={
          <ProtectedRoute
            allowedRoles={["Admin", "Manager"]}
            element={<LayoutWrapper><EditRoom /></LayoutWrapper>}
          />
        }
      />

      {/* Staff */}
      <Route
        path="/staff"
        element={
          <ProtectedRoute
            allowedRoles={["Admin", "Manager"]}
            element={<LayoutWrapper><StaffList /></LayoutWrapper>}
          />
        }
      />
      <Route
        path="/staff/create"
        element={
          <ProtectedRoute
            allowedRoles={["Admin"]}
            element={<LayoutWrapper><AddStaff /></LayoutWrapper>}
          />
        }
      />
      <Route
        path="/staff/edit"
        element={
          <ProtectedRoute
            allowedRoles={["Admin"]}
            element={<LayoutWrapper><EditStaff /></LayoutWrapper>}
          />
        }
      />

      {/* Bookings */}
      <Route
        path="/bookings"
        element={
          <ProtectedRoute
            allowedRoles={["Admin", "Manager", "Receptionist"]}
            element={<LayoutWrapper><BookingsList /></LayoutWrapper>}
          />
        }
      />
      <Route
        path="/bookings/create"
        element={
          <ProtectedRoute
            allowedRoles={["Admin", "Manager", "Receptionist"]}
            element={<LayoutWrapper><CreateBooking /></LayoutWrapper>}
          />
        }
      />

      {/* Guests */}
      <Route
        path="/guests"
        element={
          <ProtectedRoute
            allowedRoles={["Admin", "Manager", "Receptionist"]}
            element={<LayoutWrapper><GuestsList /></LayoutWrapper>}
          />
        }
      />
      <Route
        path="/guests/create"
        element={
          <ProtectedRoute
            allowedRoles={["Admin", "Manager", "Receptionist"]}
            element={<LayoutWrapper><CreateGuest /></LayoutWrapper>}
          />
        }
      />

      {/* Reports */}
      <Route
        path="/reports"
        element={
          <ProtectedRoute
            allowedRoles={["Admin", "Manager"]}
            element={<LayoutWrapper><Reports /></LayoutWrapper>}
          />
        }
      />

      {/* Settings */}
      <Route
        path="/settings"
        element={
          <ProtectedRoute
            allowedRoles={["Admin", "Manager", "Receptionist"]}
            element={<LayoutWrapper><Settings /></LayoutWrapper>}
          />
        }
      />
      <Route
        path="/settings/profile"
        element={
          <ProtectedRoute
            allowedRoles={["Admin", "Manager", "Receptionist"]}
            element={<LayoutWrapper><Profile /></LayoutWrapper>}
          />
        }
      />
      <Route
        path="/settings/logout"
        element={
          <ProtectedRoute
            allowedRoles={["Admin", "Manager", "Receptionist"]}
            element={<LayoutWrapper><Logout /></LayoutWrapper>}
          />
        }
      />

      {/* Login / Signup (public) */}
      <Route path="/settings/login" element={<Login />} />
      <Route path="/settings/signup" element={<Signup />} />
    </Routes>
  );
}