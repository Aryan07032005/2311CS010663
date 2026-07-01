import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
} from "@mui/material";

function SortBar({ sort, setSort }) {
  return (
    <FormControl
      sx={{
        width: 220,
        margin: "20px auto",
        display: "block",
      }}
    >
      <InputLabel>Sort By</InputLabel>

      <Select
        value={sort}
        label="Sort By"
        onChange={(e) => setSort(e.target.value)}
      >
        <MenuItem value="idAsc">
          ID (Oldest)
        </MenuItem>

        <MenuItem value="idDesc">
          ID (Newest)
        </MenuItem>

        <MenuItem value="asc">
          Title A-Z
        </MenuItem>

        <MenuItem value="desc">
          Title Z-A
        </MenuItem>
      </Select>
    </FormControl>
  );
}

export default SortBar;