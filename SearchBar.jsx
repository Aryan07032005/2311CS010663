import { TextField } from "@mui/material";

function SearchBar({ search, setSearch }) {
  return (
    <TextField
      label="Search Notifications"
      variant="outlined"
      fullWidth
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      sx={{
        width: "80%",
        margin: "20px auto",
        display: "block",
      }}
    />
  );
}

export default SearchBar;