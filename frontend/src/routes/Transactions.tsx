import SearchIcon from "@mui/icons-material/Search";
import { Box, InputAdornment, TextField, Typography } from "@mui/material";
import { grey } from "@mui/material/colors";
import { useQuery } from "@tanstack/react-query";
import LatestTransactions from "../components/LatestTransactions";
import { useTransactions } from "../hooks/api/useTransactions";

interface TransactionData {
  id: string;
  date: string;
  title: string;
  type: string;
  recurrent: boolean;
  value: number;
}

function isTransaction(item: unknown): item is TransactionData {
  return (
    typeof item === "object" &&
    item !== null &&
    "id" in item &&
    "date" in item &&
    "title" in item &&
    "type" in item &&
    "recurrent" in item
  );
}

function Transactions() {
  const { getTransactions } = useTransactions();
  const { data } = useQuery({
    queryKey: ["transactions"],
    queryFn: () => getTransactions(),
  });
  const transactions: TransactionData[] = Array.isArray(data) ? data.filter(isTransaction) : [];

  return (
    <>
      <Typography component="h1" variant="h4" fontWeight={600} mb={4}>
        Transactions
      </Typography>
      <Box>
        <form>
          <TextField
            fullWidth
            label=""
            variant="outlined"
            size="medium"
            placeholder="Find transaction"
            // onChange={handleSearchChange}
            InputProps={{
              style: { fontSize: "14px", height: "40px" },
              startAdornment: (
                <InputAdornment position="start" sx={{ color: grey[800] }}>
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            sx={{ mb: 2 }}
          />
        </form>
        <LatestTransactions data={transactions} headOnly={false} />
      </Box>
    </>
  );
}   

export default Transactions;
