import "./App.css";
import { useEffect, useState } from "react";
import {
  Button,
  Stack,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
} from "@mui/material";

import NotificationsIcon from "@mui/icons-material/Notifications";

import { getNotifications } from "./services/notificationService";

import NotificationCard from "./components/NotificationCard";
import SearchBar from "./components/SearchBar";
import DashboardCards from "./components/DashboardCards";
import PaginationBar from "./components/PaginationBar";

function App() {
  const [notifications, setNotifications] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [sort, setSort] = useState("idDesc");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const notificationsPerPage = 10;

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const data = await getNotifications();
        setNotifications(data);
      } catch (err) {
        console.error(err);
        setError("Unable to fetch notifications.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return (
      <h2 style={{ textAlign: "center" }}>
        Loading Notifications...
      </h2>
    );
  }

  if (error) {
    return (
      <h2 style={{ textAlign: "center", color: "red" }}>
        {error}
      </h2>
    );
  }

  // ======================
  // FILTER LOGIC
  // ======================
  const filteredNotifications = notifications.filter((notification) => {
    const category =
      notification.id % 3 === 0
        ? "Placement"
        : notification.id % 3 === 1
        ? "Result"
        : "Event";

    const matchesSearch = notification.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || category === filter;

    return matchesSearch && matchesFilter;
  });

  // ======================
  // SORT LOGIC
  // ======================
  const sortedNotifications = [...filteredNotifications].sort((a, b) => {
    const titleA = a.title.toLowerCase();
    const titleB = b.title.toLowerCase();

    switch (sort) {
      case "az":
        return titleA.localeCompare(titleB);

      case "za":
        return titleB.localeCompare(titleA);

      case "idAsc":
        return a.id - b.id;

      case "idDesc":
        return b.id - a.id;

      default:
        return 0;
    }
  });

  // ======================
  // PAGINATION LOGIC
  // ======================
  const totalPages = Math.ceil(
    sortedNotifications.length / notificationsPerPage
  );

  const startIndex = (currentPage - 1) * notificationsPerPage;
  const endIndex = startIndex + notificationsPerPage;

  const currentNotifications =
    sortedNotifications.slice(startIndex, endIndex);

  const unreadCount = notifications.length;

  return (
    <div>
      {/* ======================
          APP BAR
      ====================== */}
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Campus Notification System
          </Typography>

          <Typography sx={{ marginRight: 3 }}>
            {new Date().toLocaleDateString()}
          </Typography>

          <IconButton color="inherit">
            <Badge badgeContent={unreadCount} color="error">
              <NotificationsIcon />
            </Badge>
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* DASHBOARD */}
      <DashboardCards notifications={filteredNotifications} />

      {/* SEARCH */}
      <SearchBar search={search} setSearch={setSearch} />

      {/* SORT */}
      <FormControl
        sx={{
          minWidth: 200,
          display: "block",
          margin: "20px auto",
        }}
      >
        <InputLabel>Sort By</InputLabel>

        <Select
          value={sort}
          label="Sort By"
          onChange={(e) => {
            setSort(e.target.value);
            setCurrentPage(1);
          }}
        >
          <MenuItem value="idDesc">ID (Newest)</MenuItem>
          <MenuItem value="idAsc">ID (Oldest)</MenuItem>
          <MenuItem value="az">Title A → Z</MenuItem>
          <MenuItem value="za">Title Z → A</MenuItem>
        </Select>
      </FormControl>

      {/* FILTER BUTTONS (RESPONSIVE) */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        justifyContent="center"
        alignItems="center"
        sx={{ marginBottom: 3 }}
      >
        <Button
          variant={filter === "All" ? "contained" : "outlined"}
          onClick={() => {
            setFilter("All");
            setCurrentPage(1);
          }}
        >
          All
        </Button>

        <Button
          variant={filter === "Placement" ? "contained" : "outlined"}
          onClick={() => {
            setFilter("Placement");
            setCurrentPage(1);
          }}
        >
          Placement
        </Button>

        <Button
          variant={filter === "Result" ? "contained" : "outlined"}
          onClick={() => {
            setFilter("Result");
            setCurrentPage(1);
          }}
        >
          Result
        </Button>

        <Button
          variant={filter === "Event" ? "contained" : "outlined"}
          onClick={() => {
            setFilter("Event");
            setCurrentPage(1);
          }}
        >
          Event
        </Button>
      </Stack>

      {/* NOTIFICATIONS */}
      {currentNotifications.map((notification) => (
        <NotificationCard
          key={notification.id}
          title={notification.title}
          message={notification.body}
          category={
            notification.id % 3 === 0
              ? "Placement"
              : notification.id % 3 === 1
              ? "Result"
              : "Event"
          }
        />
      ))}

      {/* PAGINATION */}
      <PaginationBar
        currentPage={currentPage}
        totalPages={totalPages}
        onPrevious={() => setCurrentPage((p) => p - 1)}
        onNext={() => setCurrentPage((p) => p + 1)}
      />
    </div>
  );
}

export default App;