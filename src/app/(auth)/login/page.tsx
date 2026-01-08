"use client";

import { Box, Button } from "@mui/material";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/dashboard");
  };

  return (
    <Box
      component="form"
      onSubmit={handleLogin}
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
      }}
    >
      <label>Username</label>
      <input
        style={{
          margin: "10px",
          padding: "10px",
          border: "2px solid blue",
        }}
        type="text"
        aria-label="username"
        placeholder="Enter Username or ID"
      />
      <label>password</label>
      <input
        style={{
          margin: "10px",
          padding: "10px",
          border: "2px solid blue",
        }}
        type="password"
        aria-label="password"
        placeholder="Enter Password"
      />

      {/* <Link href="/dashboard">
     <Button variant="contained">Log IN</Button>
      </Link> */}

      <Button variant="contained" type="submit">
        Log IN
      </Button>
    </Box>
  );
}
