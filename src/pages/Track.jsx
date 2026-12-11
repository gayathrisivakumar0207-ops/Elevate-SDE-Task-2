
import React, { useState } from 'react';
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper
} from '@mui/material';

function Track() {
  const [appId, setAppId] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleTrack = () => {
    setResult(null);
    setError('');

    if (!appId.trim()) {
      setError('Please enter Application ID');
      return;
    }

    if (appId.trim().toUpperCase() === '#APP-0001' ||
        appId.trim().toUpperCase() === 'APP-0001') {
      setResult({
        name: 'Gayathri',
        status: 'Pending',
        date: '11-12-2026'
      });
    } else {
      setError('Application ID not found');
    }
  };

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto', p: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h4" fontWeight="bold" mb={3}>
          Track Application
        </Typography>

        <TextField
          fullWidth
          label="Application ID"
          value={appId}
          onChange={(e) => setAppId(e.target.value)}
        />

        <Button
          variant="contained"
          fullWidth
          sx={{ mt: 3 }}
          onClick={handleTrack}
        >
          Track
        </Button>

        {error && (
          <Typography color="error" sx={{ mt: 2 }}>
            {error}
          </Typography>
        )}

        {result && (
          <Box sx={{ mt: 3 }}>
            <Typography>Name: {result.name}</Typography>
            <Typography>Status: {result.status}</Typography>
            <Typography>Submission Date: {result.date}</Typography>
          </Box>
        )}
      </Paper>
    </Box>
  );
}

export default Track;
