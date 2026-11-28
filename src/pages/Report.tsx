import { Box, CircularProgress, Grid, Paper } from "@mui/material";
import MonthSelector from "../components/MonthSelector";
import CategoryChart from "../components/CategoryChart";
import BarChart from "../components/BarChart";
import TransactionTable from "../components/TransactionTable";
import { useEffect } from "react";
import { useLoginUserContext } from "../context/LoginUserContext";
import { useNavigate } from "react-router-dom";

const Report = () => {
  const commonPaperStyle = {
    height: "400px",
    display: "flex",
    flexDirection: "column",
    p: 2,
  };

  const navigate = useNavigate();
  const { token, loading } = useLoginUserContext();

  // ログインしていない時はログインページへ遷移
  useEffect(() => {
    if (!token && !loading) {
      navigate("/login");
    }
  }, [token, loading, navigate]);

  // ログイン中の時は何も表示しない
  if (!token || loading) {
    return (
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CircularProgress aria-label="Loading…" />
      </Box>
    );
  }
  return (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12 }}>
        <MonthSelector />
      </Grid>
      <Grid size={{ xs: 12, md: 4 }}>
        <Paper sx={commonPaperStyle}>
          {/* 円グラフ */}
          <CategoryChart />
        </Paper>
      </Grid>
      <Grid size={{ xs: 12, md: 8 }}>
        <Paper sx={commonPaperStyle}>
          {/* 棒グラフ */}
          <BarChart />
        </Paper>
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TransactionTable />
      </Grid>
    </Grid>
  );
};

export default Report;
