import React from "react";
import { Card, CardContent, Typography } from "@mui/material";

export default function StatCard({ title, value, accent }) {
  return (
    <Card
      sx={{
        borderLeft: `6px solid ${accent}`,
        background: "#111827",
        color: accent,
        borderRadius: 2,
      }}
    >
      <CardContent>
        <Typography variant="subtitle2" color={accent}>
          {title}
        </Typography>
        <Typography variant="h4" fontWeight="bold">
          {value}
        </Typography>
      </CardContent>
    </Card>
  );
}
