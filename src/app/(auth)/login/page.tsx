"use client";
import { Box, Button, TextField, Typography } from "@mui/material";
import { useState } from "react";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    console.log("email : ", email);
    console.log("Password : ", password);
  }

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        backgroundColor: "white",
        color: "black",
        padding: "25px",
        maxWidth: 400,
        margin: "40px auto",
        display: "flex",
        flexDirection: "column",
        gap: 2,
      }}
    >
      <Typography>Login Page</Typography>

      <TextField
        value={email}
        name="email"
        label="Email"
        type="email"
        required
        onChange={(e) => setEmail(e.target.value)}
      />

      <TextField
        value={password}
        name="password"
        label="Password"
        type="password"
        required
        onChange={(e) => setPassword(e.target.value)}
      />

      <Button type="submit" variant="contained">
        Login
      </Button>
    </Box>
  );
}

export default function LoginPage() {
  return <LoginForm />;
}
