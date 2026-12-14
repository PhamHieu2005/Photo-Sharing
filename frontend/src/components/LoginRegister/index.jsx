import React, { useState } from "react";
import { TextField, Button, Typography, Box, Paper, Grid, Alert } from "@mui/material";
import "./styles.css";

function LoginRegister({ onLogin }) {
  const [showRegister, setShowRegister] = useState(false);

  const [loginName, setLoginName] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [regLoginName, setRegLoginName] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regPasswordConfirm, setRegPasswordConfirm] = useState("");
  const [regFirstName, setRegFirstName] = useState("");
  const [regLastName, setRegLastName] = useState("");
  const [regLocation, setRegLocation] = useState("");
  const [regDescription, setRegDescription] = useState("");
  const [regOccupation, setRegOccupation] = useState("");
  const [regError, setRegError] = useState("");
  const [regSuccess, setRegSuccess] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError("");

    try {
      const response = await fetch("http://localhost:8081/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          login_name: loginName,
          password: loginPassword,
        }),
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      const data = await response.json();
      onLogin(data);
    } catch (error) {
      setLoginError(error.message || "Login failed");
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setRegError("");
    setRegSuccess("");

    if (regPassword !== regPasswordConfirm) {
      setRegError("Passwords do not match");
      return;
    }

    try {
      const response = await fetch("http://localhost:8081/user", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          login_name: regLoginName,
          password: regPassword,
          first_name: regFirstName,
          last_name: regLastName,
          location: regLocation,
          description: regDescription,
          occupation: regOccupation,
        }),
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      const data = await response.json();
      setRegSuccess(`User ${data.login_name} created successfully!`);

      setRegLoginName("");
      setRegPassword("");
      setRegPasswordConfirm("");
      setRegFirstName("");
      setRegLastName("");
      setRegLocation("");
      setRegDescription("");
      setRegOccupation("");
    } catch (error) {
      setRegError(error.message || "Registration failed");
    }
  };

  return (
    <Box className="login-register-container">
      <Grid container spacing={4} justifyContent="center">
        <Grid item xs={12} md={5}>
          <Paper elevation={3} sx={{ padding: 4 }}>
            <Typography variant="h5" gutterBottom>
              Login
            </Typography>

            <form onSubmit={handleLogin}>
              <TextField
                fullWidth
                label="Login Name"
                margin="normal"
                value={loginName}
                onChange={(e) => setLoginName(e.target.value)}
                required
              />
              <TextField
                fullWidth
                label="Password"
                type="password"
                margin="normal"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                required
              />
              {loginError && (
                <Alert severity="error" sx={{ mt: 2 }}>
                  {loginError}
                </Alert>
              )}
              <Button type="submit" fullWidth variant="contained" size="large" sx={{ mt: 2 }}>
                Login
              </Button>

              <Button
                fullWidth
                variant="outlined"
                size="large"
                sx={{ mt: 2 }}
                onClick={() => setShowRegister(!showRegister)}
              >
                {showRegister ? "Hide Registration Form" : "Create New Account"}
              </Button>
            </form>
          </Paper>
        </Grid>

        {showRegister && (
          <Grid item xs={12} md={5}>
            <Paper elevation={3} sx={{ p: 4 }}>
              <Typography variant="h5" gutterBottom>
                Register
              </Typography>

              <form onSubmit={handleRegister}>
                <TextField
                  fullWidth
                  label="Login Name *"
                  margin="normal"
                  value={regLoginName}
                  onChange={(e) => setRegLoginName(e.target.value)}
                />
                <TextField
                  fullWidth
                  label="Password *"
                  type="password"
                  margin="normal"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                />
                <TextField
                  fullWidth
                  label="Confirm Password *"
                  type="password"
                  margin="normal"
                  value={regPasswordConfirm}
                  onChange={(e) => setRegPasswordConfirm(e.target.value)}
                />
                <TextField
                  fullWidth
                  label="First Name *"
                  margin="normal"
                  value={regFirstName}
                  onChange={(e) => setRegFirstName(e.target.value)}
                />
                <TextField
                  fullWidth
                  label="Last Name *"
                  margin="normal"
                  value={regLastName}
                  onChange={(e) => setRegLastName(e.target.value)}
                />
                <TextField
                  fullWidth
                  label="Location"
                  margin="normal"
                  value={regLocation}
                  onChange={(e) => setRegLocation(e.target.value)}
                />
                <TextField
                  fullWidth
                  label="Description"
                  margin="normal"
                  multiline
                  rows={3}
                  value={regDescription}
                  onChange={(e) => setRegDescription(e.target.value)}
                />
                <TextField
                  fullWidth
                  label="Occupation"
                  margin="normal"
                  value={regOccupation}
                  onChange={(e) => setRegOccupation(e.target.value)}
                />

                {regError && (
                  <Alert severity="error" sx={{ mt: 2 }}>
                    {regError}
                  </Alert>
                )}
                {regSuccess && (
                  <Alert severity="success" sx={{ mt: 2 }}>
                    {regSuccess}
                  </Alert>
                )}

                <Button type="submit" fullWidth variant="contained" size="large" sx={{ mt: 2 }}>
                  Register Me
                </Button>
              </form>
            </Paper>
          </Grid>
        )}
      </Grid>
    </Box>
  );
}

export default LoginRegister;
