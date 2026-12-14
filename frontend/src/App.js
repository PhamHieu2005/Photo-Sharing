import "./App.css";

import React, { useState } from "react";
import { Grid, Paper } from "@mui/material";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";

import TopBar from "./components/TopBar";
import UserDetail from "./components/UserDetail";
import UserList from "./components/UserList";
import UserPhotos from "./components/UserPhotos";
import LoginRegister from "./components/LoginRegister";
import UploadPhoto from "./components/UploadPhoto";

const App = (props) => {
  // Đọc user từ sessionStorage ngay khi khởi tạo, để F5 không bị đưa về trang login
  const [user, setUser] = useState(() => JSON.parse(sessionStorage.getItem("user")));

  const handleLogin = (userData) => {
    setUser(userData);
    sessionStorage.setItem("user", JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    sessionStorage.removeItem("user");
  };

  return (
    <Router>
      <div>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TopBar user={user} onLogout={handleLogout} />
          </Grid>
          <div className="main-topbar-buffer" />

          {user && (
            <Grid item sm={3}>
              <Paper className="main-grid-item">
                <UserList />
              </Paper>
            </Grid>
          )}

          <Grid item sm={user ? 9 : 12}>
            <Paper className="main-grid-item">
              <Routes>
                <Route
                  path="/login"
                  element={
                    user ? (
                      <Navigate to={`/users/${user._id}`} replace />
                    ) : (
                      <LoginRegister onLogin={handleLogin} />
                    )
                  }
                />

                <Route
                  path="/users/:userId"
                  element={user ? <UserDetail /> : <Navigate to="/login" replace />}
                />
                <Route
                  path="/photos/:userId"
                  element={user ? <UserPhotos /> : <Navigate to="/login" replace />}
                />
                <Route
                  path="/photos/new"
                  element={user ? <UploadPhoto user={user} /> : <Navigate to="/login" replace />}
                />

                <Route
                  path="*"
                  element={<Navigate to={user ? `/users/${user._id}` : "/login"} replace />}
                />
              </Routes>
            </Paper>
          </Grid>
        </Grid>
      </div>
    </Router>
  );
};

export default App;
