import { Card, CardContent, Stack, Typography, Box } from "@mui/material";

export default function StatCard({ label, value, icon, tint, helper }) {
  return (
    <Card elevation={0} className="stat-card">
      <CardContent>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
          <Box>
            <Typography color="text.secondary" variant="body2" fontWeight={600}>{label}</Typography>
            <Typography variant="h4" sx={{ mt: 1 }}>{value ?? 0}</Typography>
            <Typography variant="caption" color="text.secondary">{helper}</Typography>
          </Box>
          <Box sx={{ bgcolor: tint, color: "primary.main", p: 1.2, borderRadius: 2, display: "flex" }}>
            {icon}
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
}
