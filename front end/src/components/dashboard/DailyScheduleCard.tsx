import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  LinearProgress,
  Avatar,
} from "@mui/material";
import {
  AccessTime as TimeIcon,
  Medication as MedicationIcon,
  FitnessCenter as ExerciseIcon,
  Restaurant as DietIcon,
  HdrAuto as RestIcon,
  Psychology as TherapyIcon,
  LocalHospital as CheckupIcon,
  CheckCircle as CheckCircleIcon,
  Schedule as PendingIcon,
  Warning as MissedIcon,
  PlayCircle as InProgressIcon,
} from "@mui/icons-material";
import type { MockPatient } from "./mockData";

interface DailyScheduleCardProps {
  patient: MockPatient;
}

const typeIcon: Record<string, JSX.Element> = {
  medication: <MedicationIcon sx={{ fontSize: 18 }} />,
  exercise: <ExerciseIcon sx={{ fontSize: 18 }} />,
  diet: <DietIcon sx={{ fontSize: 18 }} />,
  rest: <RestIcon sx={{ fontSize: 18 }} />,
  therapy: <TherapyIcon sx={{ fontSize: 18 }} />,
  checkup: <CheckupIcon sx={{ fontSize: 18 }} />,
};

const typeColor: Record<string, string> = {
  medication: "#5f8787",
  exercise: "#9db7b7",
  diet: "#fbcb97",
  rest: "#999",
  therapy: "#d3c2f8",
  checkup: "#8dd6a3",
};

const statusIcon: Record<string, JSX.Element> = {
  done: <CheckCircleIcon sx={{ color: "#8dd6a3", fontSize: 20 }} />,
  pending: <PendingIcon sx={{ color: "#999", fontSize: 20 }} />,
  missed: <MissedIcon sx={{ color: "#e78a53", fontSize: 20 }} />,
  "in-progress": <InProgressIcon sx={{ color: "#5f8787", fontSize: 20 }} />,
};

const statusColor: Record<string, string> = {
  done: "#8dd6a3",
  pending: "#999",
  missed: "#e78a53",
  "in-progress": "#5f8787",
};

export function DailyScheduleCard({ patient }: DailyScheduleCardProps) {
  const { dailySchedule } = patient;
  const completedCount = dailySchedule.filter((s) => s.status === "done").length;
  const progressPercent = Math.round((completedCount / dailySchedule.length) * 100);

  const today = new Date();
  const dateStr = today.toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Card
      sx={{
        height: "100%",
        background: "linear-gradient(135deg, #1a191c 0%, #2c282d 100%)",
        border: "1px solid #3a3439",
      }}
    >
      <CardContent>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <TimeIcon sx={{ color: "#5f8787" }} />
            <Typography variant="h6" sx={{ color: "#e4dfd9" }}>
              Today's Schedule
            </Typography>
          </Box>
          <Typography variant="caption" sx={{ color: "#999" }}>
            {dateStr}
          </Typography>
        </Box>

        <Box sx={{ mb: 2, mt: 1 }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
            <Typography variant="caption" sx={{ color: "#999" }}>
              Daily Progress
            </Typography>
            <Typography variant="caption" sx={{ color: "#9db7b7" }}>
              {completedCount}/{dailySchedule.length} tasks ({progressPercent}%)
            </Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={progressPercent}
            sx={{
              height: 6,
              borderRadius: 3,
              bgcolor: "#242226",
              "& .MuiLinearProgress-bar": {
                bgcolor: progressPercent >= 70 ? "#8dd6a3" : progressPercent >= 40 ? "#5f8787" : "#f2d08a",
                borderRadius: 3,
              },
            }}
          />
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 1, overflowY: "auto", maxHeight: 400 }}>
          {dailySchedule.map((item) => (
            <Box
              key={item.id}
              sx={{
                p: 1.25,
                borderRadius: 2,
                bgcolor: item.status === "in-progress" ? "#5f878720" : "#242226",
                border: `1px solid ${item.status === "in-progress" ? "#5f8787" : "#3a3439"}`,
                opacity: item.status === "missed" ? 0.7 : 1,
              }}
            >
              <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
                <Avatar
                  sx={{
                    width: 32,
                    height: 32,
                    bgcolor: `${typeColor[item.type]}22`,
                    color: typeColor[item.type],
                  }}
                >
                  {typeIcon[item.type]}
                </Avatar>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <Typography
                      variant="body2"
                      sx={{
                        color: "#e4dfd9",
                        fontWeight: 500,
                        textDecoration: item.status === "done" ? "line-through" : "none",
                      }}
                    >
                      {item.title}
                    </Typography>
                    {statusIcon[item.status]}
                  </Box>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 0.25 }}>
                    <TimeIcon sx={{ fontSize: 12, color: "#999" }} />
                    <Typography variant="caption" sx={{ color: "#999" }}>
                      {item.time} - {item.endTime}
                    </Typography>
                    <Chip
                      label={item.type}
                      size="small"
                      sx={{
                        bgcolor: `${typeColor[item.type]}22`,
                        color: typeColor[item.type],
                        fontSize: "0.65rem",
                        height: 18,
                        textTransform: "capitalize",
                      }}
                    />
                  </Box>
                  {item.status !== "done" && (
                    <Box sx={{ mt: 0.75 }}>
                      {item.instructions.slice(0, 2).map((inst, idx) => (
                        <Typography
                          key={idx}
                          variant="caption"
                          sx={{ color: "#b8afae", display: "block", fontSize: "0.75rem" }}
                        >
                          • {inst}
                        </Typography>
                      ))}
                      {item.instructions.length > 2 && (
                        <Typography variant="caption" sx={{ color: "#999", fontSize: "0.7rem" }}>
                          +{item.instructions.length - 2} more instructions
                        </Typography>
                      )}
                    </Box>
                  )}
                  {item.notes && (
                    <Typography
                      variant="caption"
                      sx={{
                        color: "#f2d08a",
                        display: "block",
                        mt: 0.5,
                        fontSize: "0.7rem",
                        fontStyle: "italic",
                      }}
                    >
                      Note: {item.notes}
                    </Typography>
                  )}
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
}
