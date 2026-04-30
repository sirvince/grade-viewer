import { useState } from "react";

import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Divider,
  Fade,
  InputAdornment,
  Paper,
  TextField,
  Typography,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import SchoolIcon from "@mui/icons-material/School";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

import { db } from "../firebase";
import { collection, getDocs, query, where } from "firebase/firestore";

import ResultCard from "../components/ResultCard";

export default function StudentPage() {
  const [studentId, setStudentId] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!studentId.trim()) return;

    try {
      setLoading(true);

      const q = query(
        collection(db, "grades"),
        where("studentId", "==", studentId.trim()),
      );

      const snapshot = await getDocs(q);

      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setResults(data);
    } catch (error) {
      console.error("Error fetching grades:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        background: "#ffffff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 600,
          p: { xs: 4, md: 6 },
          borderRadius: 5,
          background: "#ffffff",
          border: "1px solid #e2e8f0",
          boxShadow: "0 10px 40px rgba(0,0,0,0.06)",
        }}
      >
        {/* HEADER */}
        <Box
          sx={{
            textAlign: "center",
            mb: 5,
          }}
        >
          <Box
            sx={{
              width: 85,
              height: 85,
              borderRadius: "24px",
              background: "linear-gradient(135deg, #1976d2 0%, #1565c0 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 24px",
              boxShadow: "0 10px 24px rgba(25,118,210,0.25)",
            }}
          >
            <SchoolIcon
              sx={{
                color: "#fff",
                fontSize: 45,
              }}
            />
          </Box>

          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              color: "#0f172a",
              mb: 1,
              fontSize: {
                xs: "2rem",
                md: "2.7rem",
              },
            }}
          >
            Grade Consultation
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: "#64748b",
              maxWidth: 420,
              margin: "0 auto",
              lineHeight: 1.8,
            }}
          >
            View your academic records and grade status securely using your
            Student ID.
          </Typography>
        </Box>

        {/* SEARCH */}
        <Box sx={{ mb: 3 }}>
          <TextField
            fullWidth
            placeholder="Enter Student ID"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSearch();
              }
            }}
            variant="outlined"
            sx={{
              mb: 2,
              "& .MuiOutlinedInput-root": {
                borderRadius: 3,
                background: "#fff",
                transition: "0.3s",
                fontSize: "1rem",

                "& fieldset": {
                  borderColor: "#dbe2ea",
                },

                "&:hover fieldset": {
                  borderColor: "#1976d2",
                },

                "&.Mui-focused fieldset": {
                  borderWidth: "2px",
                },
              },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon
                    sx={{
                      color: "#94a3b8",
                    }}
                  />
                </InputAdornment>
              ),
            }}
          />

          <Button
            variant="contained"
            fullWidth
            size="large"
            onClick={handleSearch}
            disabled={!studentId || loading}
            sx={{
              py: 1.7,
              borderRadius: 3,
              textTransform: "none",
              fontSize: "1rem",
              fontWeight: 700,
              background: "linear-gradient(135deg, #1976d2 0%, #1565c0 100%)",
              boxShadow: "0 10px 24px rgba(25,118,210,0.20)",
              transition: "all 0.3s ease",

              "&:hover": {
                transform: "translateY(-2px)",
                boxShadow: "0 14px 30px rgba(25,118,210,0.30)",
              },
            }}
          >
            {loading ? (
              <>
                <CircularProgress
                  size={22}
                  sx={{
                    color: "#fff",
                    mr: 1,
                  }}
                />
                Searching...
              </>
            ) : (
              "Check Result"
            )}
          </Button>
        </Box>

        {/* NOTICE */}
        {/* <Box
          sx={{
            display: "flex",
            gap: 1.5,
            alignItems: "flex-start",
            background: "#f8fafc",
            border: "1px solid #e2e8f0",
            borderRadius: 3,
            p: 2,
            mb: results ? 3 : 0,
          }}
        >
          <InfoOutlinedIcon
            sx={{
              color: "#1976d2",
              mt: "2px",
            }}
          />

          <Typography
            variant="body2"
            sx={{
              color: "#64748b",
              lineHeight: 1.7,
            }}
          >
            Please verify your Student ID before searching. If no record
            appears, contact your registrar or administrator.
          </Typography>
        </Box> */}

        {/* RESULTS */}
        <Fade in={!!results}>
          <Box>
            {results && !loading && (
              <>
                <Divider sx={{ my: 3 }} />

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 3,
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      color: "#0f172a",
                    }}
                  >
                    Search Results
                  </Typography>

                  {/* {results.length > 0 && (
                    <Chip
                      label={`${results.length} Subject(s)`}
                      color="primary"
                      sx={{
                        fontWeight: 600,
                        borderRadius: 2,
                      }}
                    />
                  )} */}
                </Box>

                {results.length === 0 ? (
                  <Box
                    sx={{
                      py: 5,
                      textAlign: "center",
                    }}
                  >
                    <Typography
                      variant="body1"
                      sx={{
                        color: "#94a3b8",
                        fontWeight: 500,
                      }}
                    >
                      No record found
                    </Typography>
                  </Box>
                ) : (
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 2,
                    }}
                  >
                    {results.map((item) => (
                      <ResultCard
                        key={item.id}
                        subject={item.subject}
                        status={item.status}
                      />
                    ))}
                  </Box>
                )}
              </>
            )}
          </Box>
        </Fade>
      </Paper>
    </Box>
  );
}
