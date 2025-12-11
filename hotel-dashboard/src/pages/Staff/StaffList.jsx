import React, { useEffect, useState } from "react";
import {
  Paper,
  Typography,
  Box,
  Button,
  Stack,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function StaffList() {
  const [staff, setStaff] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const navigate = useNavigate();

  // Fetch staff
  const fetchStaff = async () => {
    try {
      const res = await api.get("/staff");
      setStaff(res.data.staff);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch staff list");
    }
  };

  useEffect(() => {
    fetchStaff();
  }, []);

  // Delete staff
  const handleDelete = async () => {
    try {
      await api.delete(`/staff/${deleteId}`);
      setOpenDialog(false);
      fetchStaff();
      alert("Staff deleted successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to delete staff");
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
        Staff List
      </Typography>

      {staff.length === 0 ? (
        <Typography>No staff found.</Typography>
      ) : (
        staff.map((st) => (
          <Box
            key={st._id}
            sx={{
              p: 2,
              mb: 2,
              borderRadius: "8px",
              background: "#1f2837",
              border: "1px solid #00eaff30",
            }}
          >
            <Typography><strong>Name:</strong> {st.name}</Typography>
            <Typography><strong>Email:</strong> {st.email}</Typography>
            <Typography><strong>Phone:</strong> {st.phone}</Typography>
            <Typography><strong>Role:</strong> {st.role}</Typography>
            <Typography><strong>Salary:</strong> {st.salary}</Typography>
            <Typography><strong>Shift:</strong> {st.shift}</Typography>
            <Typography><strong>Status:</strong> {st.status}</Typography>
            <Typography><strong>Address:</strong> {st.address}</Typography>
            <Typography>
              <strong>Image:</strong> {st.imageUrl || "No Image"}
            </Typography>

            <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
              <Button
                variant="contained"
                color="primary"
                onClick={() => navigate(`/staff/edit/${st._id}`)}
              >
                Edit
              </Button>

              <Button
                variant="contained"
                color="error"
                onClick={() => {
                  setDeleteId(st._id);
                  setOpenDialog(true);
                }}
              >
                Delete
              </Button>
            </Stack>
          </Box>
        ))
      )}

      {/* Refresh Button */}
      <Button variant="contained" sx={{ mt: 3 }} onClick={fetchStaff}>
        Refresh List
      </Button>

      {/* Delete Confirmation Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>Delete Staff</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete this staff member?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button color="error" onClick={handleDelete}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
}
