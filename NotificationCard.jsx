import { Card, CardContent, Typography, Chip, Stack } from "@mui/material";

function NotificationCard({ title, message, category }) {
  const getColor = () => {
    switch (category) {
      case "Placement":
        return "success";
      case "Result":
        return "primary";
      case "Event":
        return "warning";
      default:
        return "default";
    }
  };

  return (
    <Card
      sx={{
        width: { xs: "90%", sm: "70%", md: "60%" }, // ✅ RESPONSIVE WIDTH
        margin: "15px auto",
        padding: 1,
        boxShadow: 3,
        borderRadius: 3,
        transition: "0.3s",
        "&:hover": {
          transform: "scale(1.02)",
        },
      }}
    >
      <CardContent>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          spacing={1}
        >
          <Typography
            variant="h6"
            sx={{ fontSize: { xs: "1rem", sm: "1.2rem" } }}
          >
            {title}
          </Typography>

          <Chip size="small" label={category} color={getColor()} />
        </Stack>

        <Typography
          variant="body2"
          sx={{
            marginTop: 1,
            color: "gray",
            fontSize: { xs: "0.8rem", sm: "0.9rem" },
          }}
        >
          {message}
        </Typography>
      </CardContent>
    </Card>
  );
}

export default NotificationCard;