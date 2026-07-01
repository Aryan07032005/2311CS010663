import { Card, CardContent, Typography, Grid } from "@mui/material";

function DashboardCards({ notifications }) {
  const placement = notifications.filter(
    (n) => n.id % 3 === 0
  ).length;

  const result = notifications.filter(
    (n) => n.id % 3 === 1
  ).length;

  const event = notifications.filter(
    (n) => n.id % 3 === 2
  ).length;

  return (
    <Grid container spacing={2} sx={{ padding: 2 }}>
      <Grid item xs={12} sm={4}>
        <Card sx={{ background: "#e8f5e9", textAlign: "center" }}>
          <CardContent>
            <Typography variant="h6">Placement</Typography>
            <Typography variant="h4">{placement}</Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} sm={4}>
        <Card sx={{ background: "#e3f2fd", textAlign: "center" }}>
          <CardContent>
            <Typography variant="h6">Result</Typography>
            <Typography variant="h4">{result}</Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} sm={4}>
        <Card sx={{ background: "#fff3e0", textAlign: "center" }}>
          <CardContent>
            <Typography variant="h6">Event</Typography>
            <Typography variant="h4">{event}</Typography>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}

export default DashboardCards;