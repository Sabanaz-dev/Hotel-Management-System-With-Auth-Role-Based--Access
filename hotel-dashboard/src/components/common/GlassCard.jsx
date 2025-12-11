import React from "react";
import { Card, CardContent } from "@mui/material";

export default function GlassCard({ children, sx }) {
  return (
    <Card
      sx={{
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(0,255,255,0.2)",
        backdropFilter: "blur(8px)",
        borderRadius: 2,
        ...sx,
      }}
    >
      <CardContent>{children}</CardContent>
    </Card>
  );
}
