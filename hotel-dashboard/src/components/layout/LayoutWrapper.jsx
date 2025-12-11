import React from "react";
import { Box } from "@mui/material";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function LayoutWrapper({ children }) {
  return (
    <Box sx={{ display: "flex", height: "100vh", background: "#0f1724" }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
        <Topbar />
        <Box sx={{ flexGrow: 1, p: 3, overflowY: "auto" }}>{children}</Box>
      </Box>
    </Box>
  );
}
