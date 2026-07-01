import { Button, Stack, Typography } from "@mui/material";

function PaginationBar({
  currentPage,
  totalPages,
  onPrevious,
  onNext,
}) {
  return (
    <Stack
      direction="row"
      spacing={2}
      justifyContent="center"
      alignItems="center"
      sx={{ margin: 3 }}
    >
      <Button
        variant="contained"
        disabled={currentPage === 1}
        onClick={onPrevious}
      >
        Previous
      </Button>

      <Typography>
        Page {currentPage} of {totalPages}
      </Typography>

      <Button
        variant="contained"
        disabled={currentPage === totalPages}
        onClick={onNext}
      >
        Next
      </Button>
    </Stack>
  );
}

export default PaginationBar;