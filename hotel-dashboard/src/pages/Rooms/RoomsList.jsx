import Alert from "@mui/material/Alert";
import axios from "axios";

import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";

import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

import {
  Box,
  Button,
  Card,
  Container,
  Stack,
  Typography,
  Grid,
} from "@mui/material";

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const RoomsList = () => {
  const [rooms, setRooms] = useState([]);
  const [alert, setAlert] = useState({ success: true, message: "" });

  const navigate = useNavigate();

  const apiUrl = "http://localhost:3001";

  // Fetch rooms
  const fetchRooms = async () => {
    try {
      const res = await axios.get(`${apiUrl}/rooms`);
      setRooms(res.data.rooms);
    } catch (err) {
      console.log(err);
      setAlert({
        success: false,
        message: "Failed to fetch rooms",
      });
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  // Delete room
  const deleteRoom = async (id) => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.delete(`${apiUrl}/rooms/${id}`, {
        headers: {
          authorization: token,
        },
      });

      setAlert({
        success: res.data.success,
        message: res.data.message,
      });

      fetchRooms();
    } catch (err) {
      console.log(err);
      setAlert({
        success: false,
        message: "Failed to delete room",
      });
    }
  };

  // Edit room
  const editRoom = (id) => {
    navigate(`/rooms/edit/${id}`);
  };

  return (
    <>
        <title>Rooms | Hotel App</title>
    #

      <Box sx={{ flexGrow: 1, py: 8 }}>
        <Container maxWidth="xl">
          <Stack spacing={3}>
            <Typography variant="h4">Rooms</Typography>

            <Grid container spacing={3}>
              <Grid item xs={12} md={10}>
                <Card sx={{ p: 3,background: "linear-gradient(150deg,#0f1754,#1f2837)" }}>
                  {alert.message && (
                    <Alert
                      sx={{ mb: 2 }}
                      severity={alert.success ? "success" : "error"}
                    >
                      {alert.message}
                    </Alert>
                  )}

                  <TableContainer component={Paper}>
                    <Table sx={{ minWidth: 650,background: "linear-gradient(150deg,#0f1754,#1f2837)", }}>
                      <TableHead>
                        <TableRow>
                          <TableCell>Room Number</TableCell>
                          <TableCell>Type</TableCell>
                          <TableCell>Price/Night</TableCell>
                          <TableCell>Price/Hour</TableCell>
                          <TableCell>Status</TableCell>
                          <TableCell>Images</TableCell>
                          <TableCell align="right">Actions</TableCell>
                        </TableRow>
                      </TableHead>

                      <TableBody>
                        {rooms.map((room) => (
                          <TableRow key={room._id}>
                            <TableCell>{room.roomNumber}</TableCell>
                            <TableCell>{room.type}</TableCell>
                            <TableCell>{room.pricePerNight}</TableCell>
                            <TableCell>{room.pricePerHour}</TableCell>
                            <TableCell>{room.status}</TableCell>
                            <TableCell>
                              {room.images.join(", ")}
                            </TableCell>

                            <TableCell align="right">
                              <Stack direction="row" spacing={1}>
                                <IconButton onClick={() => editRoom(room._id)}>
                                  <EditIcon />
                                </IconButton>
                                <IconButton
                                  onClick={() => deleteRoom(room._id)}
                                >
                                  <DeleteIcon color="error" />
                                </IconButton>
                              </Stack>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>

                  <Button
                    sx={{ mt: 2 }}
                    variant="contained"
                    onClick={fetchRooms}
                  >
                    Refresh List
                  </Button>
                </Card>
              </Grid>
            </Grid>
          </Stack>
        </Container>
      </Box>
    </>
  );
};

export default RoomsList;
