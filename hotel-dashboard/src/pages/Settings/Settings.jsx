// src/pages/Settings/Settings.jsx
import React, { useContext } from "react";
import { Grid, Typography, Button, Paper, Stack } from "@mui/material";
import { ColorModeContext } from "../../context/ThemeContext";

export default function Settings() {
  const colorMode = useContext(ColorModeContext);

  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Typography variant="h4" sx={{ color: "#00ffff", mb: 2 }}>
          Settings
        </Typography>
      </Grid>
      

      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 3, background: "rgba(255,255,255,0.05)" }}>
          <Stack spacing={2}>
            <Typography sx={{ color: "#e6eef8" }}>Theme</Typography>
            <Button
              variant="contained"
              color="primary"
              onClick={colorMode.toggleColorMode}
            >
              Toggle Light / Dark Mode
            </Button>
          </Stack>
        </Paper>
      </Grid>
    </Grid>
  );
}
