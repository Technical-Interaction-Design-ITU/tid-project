import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import CircularProgress from "@mui/material/CircularProgress";

// Text field with a spinner at the end while `loading` is truthy
export default function SearchInput({ value, onChange, loading, label = "Search albums or artists" }) {
  return (
    <TextField
      label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      slotProps={{
        input: {
          endAdornment: loading && (
            <InputAdornment position="end">
              <CircularProgress size={20} aria-label="Searching" />
            </InputAdornment>
          ),
        },
      }}
    />
  );
}