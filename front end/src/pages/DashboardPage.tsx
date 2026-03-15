import { ThemeProvider } from "@mui/material/styles";
import { CssBaseline, Container, Box, Typography } from "@mui/material";
import {
  Dashboard as DashboardIcon,
  Refresh as RefreshIcon,
} from "@mui/icons-material";
import { IconButton, Tooltip } from "@mui/material";

import { dashboardTheme } from "../components/dashboard/dashboardTheme";
import { mockPatient } from "../components/dashboard/mockData";
import { PatientInfoCard } from "../components/dashboard/PatientInfoCard";
import { MedicalHistoryCard } from "../components/dashboard/MedicalHistoryCard";
import { TreatmentPlanCard } from "../components/dashboard/TreatmentPlanCard";
import { DailyScheduleCard } from "../components/dashboard/DailyScheduleCard";
import { ProgressChartsCard } from "../components/dashboard/ProgressChartsCard";

export function DashboardPage() {
  const patient = mockPatient;

  return (
    <ThemeProvider theme={dashboardTheme}>
      <CssBaseline />
      <Container maxWidth="xl" sx={{ py: 2 }}>
        {/* Header */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 3,
            pb: 2,
            borderBottom: "1px solid #3a3439",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <DashboardIcon sx={{ color: "#5f8787", fontSize: 32 }} />
            <Box>
              <Typography variant="h5" sx={{ color: "#e4dfd9", fontWeight: 600 }}>
                Patient Dashboard
              </Typography>
              <Typography variant="body2" sx={{ color: "#999" }}>
                {patient.name} • {patient.surgery.type}
              </Typography>
            </Box>
          </Box>
          <Tooltip title="Refresh data">
            <IconButton sx={{ color: "#9db7b7" }}>
              <RefreshIcon />
            </IconButton>
          </Tooltip>
        </Box>

        {/* Main Grid Layout */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "1fr 1fr 1fr" },
            gap: 2,
          }}
        >
          {/* Row 1: Patient Info + Progress Charts (wider) */}
          <Box sx={{ gridColumn: { xs: "1 / -1", lg: "1 / 2" } }}>
            <PatientInfoCard patient={patient} />
          </Box>
          <Box sx={{ gridColumn: { xs: "1 / -1", lg: "2 / -1" } }}>
            <ProgressChartsCard patient={patient} />
          </Box>

          {/* Row 2: Medical History + Treatment Plan + Daily Schedule */}
          <Box sx={{ gridColumn: { xs: "1 / -1", md: "1 / 2", lg: "1 / 2" } }}>
            <MedicalHistoryCard patient={patient} />
          </Box>
          <Box sx={{ gridColumn: { xs: "1 / -1", md: "2 / 3", lg: "2 / 3" } }}>
            <TreatmentPlanCard patient={patient} />
          </Box>
          <Box sx={{ gridColumn: { xs: "1 / -1", md: "1 / -1", lg: "3 / 4" } }}>
            <DailyScheduleCard patient={patient} />
          </Box>
        </Box>

        {/* Footer */}
        <Box
          sx={{
            mt: 4,
            pt: 2,
            borderTop: "1px solid #3a3439",
            textAlign: "center",
          }}
        >
          <Typography variant="caption" sx={{ color: "#666" }}>
            Data shown is for demonstration purposes only. Last updated:{" "}
            {new Date().toLocaleString("en-IN")}
          </Typography>
        </Box>
      </Container>
    </ThemeProvider>
  );
}
