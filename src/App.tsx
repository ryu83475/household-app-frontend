import "./App.css";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Report from "./pages/Report";
import NoMatch from "./pages/NoMatch";
import AppLayout from "./components/layout/AppLayout";
import { theme } from "./theme/theme";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { TransactionContextProvider } from "./context/TransactionContext";
import { LoginUserProvider } from "./context/LoginUserContext";
import Login from "./pages/Login";
import LoginFailed from "./pages/LoginFailed";
import Register from "./pages/Register";
import RegisterSucceeded from "./pages/RegisterSucceeded";
import RegisterFailed from "./pages/RegisterFailed";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <LoginUserProvider>
          <TransactionContextProvider>
            <Routes>
              <Route path="/" element={<AppLayout />}>
                <Route index element={<Home />} />
                <Route path="/report" element={<Report />} />
                <Route path="/login" element={<Login />} />
                <Route path="/loginfailed" element={<LoginFailed />} />
                <Route path="/register" element={<Register />} />
                <Route
                  path="/registersucceeded"
                  element={<RegisterSucceeded />}
                />
                <Route path="/registerfailed" element={<RegisterFailed />} />
                <Route path="*" element={<NoMatch />} />
              </Route>
            </Routes>
          </TransactionContextProvider>
        </LoginUserProvider>
      </Router>
    </ThemeProvider>
  );
}

export default App;
