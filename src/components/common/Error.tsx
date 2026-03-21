import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';

export default function ErrorState({ message }: { message: string | undefined }, onRetry: () => void) {
  return (
    <Stack sx={{ width: '50%' , }} style={{ alignItems:"center"}} spacing={2}>

      <Alert severity="error">{message || "An error occurred."}</Alert>
    </Stack>
  );
}