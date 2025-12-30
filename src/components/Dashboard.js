import { Container, Button, Stack, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("admin");
    window.location.href = "/";
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4">Dashboard</Typography>

      <Stack spacing={2} sx={{ mt: 3 }}>
        <Button variant="contained" onClick={() => navigate("/users")}>
          Manage Users
        </Button>

        <Button variant="contained" onClick={() => navigate("/products")}>
          Manage Products
        </Button>

        <Button color="error" onClick={logout}>
          Logout
        </Button>
      </Stack>
    </Container>
  );
}

export default Dashboard;
