import { Card, CardContent, Typography, Chip, Box } from "@mui/material";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import PendingActionsIcon from "@mui/icons-material/PendingActions";

export default function ResultCard({ subject, status }) {
  const getStatusConfig = () => {
    switch (status) {
      case "Passed":
        return {
          color: "success",
          icon: <CheckCircleIcon />,
          bg: "#ecfdf3",
          border: "#bbf7d0",
        };

      case "Failed":
        return {
          color: "error",
          icon: <CancelIcon />,
          bg: "#fef2f2",
          border: "#fecaca",
        };

      default:
        return {
          color: "warning",
          icon: <PendingActionsIcon />,
          bg: "#fffbeb",
          border: "#fde68a",
        };
    }
  };

  const config = getStatusConfig();

  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 4,
        background: config.bg,
        border: `1px solid ${config.border}`,
        transition: "all 0.25s ease",

        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow: "0 8px 20px rgba(0,0,0,0.06)",
        },
      }}
    >
      <CardContent
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
          p: 2.5,
          "&:last-child": {
            pb: 2.5,
          },
        }}
      >
        {/* SUBJECT */}
        <Box>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              color: "#0f172a",
              fontSize: "1rem",
            }}
          >
            {subject}
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: "#64748b",
              mt: 0.5,
            }}
          >
            Academic Subject Status
          </Typography>
        </Box>

        {/* STATUS */}
        <Chip
          icon={config.icon}
          label={status}
          color={config.color}
          sx={{
            fontWeight: 700,
            px: 1,
            height: 38,
            borderRadius: 2,
            fontSize: "0.9rem",
          }}
        />
      </CardContent>
    </Card>
  );
}
