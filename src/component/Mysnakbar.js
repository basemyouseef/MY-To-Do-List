import * as React from 'react';
import Snackbar from '@mui/material/Snackbar';

export default function Mysnakbar({ open, message}) {
  return (
    <Snackbar
      open={open}
      messag={message}
      autoHideDuration={2000}
      message={message}
      ContentProps={{
        sx: { backgroundColor: "green", color: "white" }
      }}
    />
  );
}