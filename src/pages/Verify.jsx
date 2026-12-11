
import React, { useState } from 'react';
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper
} from '@mui/material';

function Verify() {
  const [certificateId, setCertificateId] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleVerify = () => {
    setResult(null);
    setError('');

    if (!certificateId.trim()) {
      setError('Please enter Certificate ID');
      return;
    }

    if (certificateId.trim().toUpperCase() === 'CERT-0001') {
      setResult({
        name: 'Gayathri',
        phone: '9876543210',
        date: '11-12-2026',
        status: 'Valid'
      });
    } else {
      setError('Certificate ID not found');
    }
  };

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto', p: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h4" fontWeight="bold" mb={3}>
          Verify Certificate
        </Typography>

        <TextField
          fullWidth
          label="Certificate ID"
          value={certificateId}
          onChange={(e) => setCertificateId(e.target.value)}
        />

        <Button
          variant="contained"
          fullWidth
          sx={{ mt: 3 }}
          onClick={handleVerify}
        >
          Verify
        </Button>

        {error && (
          <Typography color="error" sx={{ mt: 2 }}>
            {error}
          </Typography>
        )}

        {result && (
          <Box sx={{ mt: 3 }}>
            <Typography>Name: {result.name}</Typography>
            <Typography>Phone: {result.phone}</Typography>
            <Typography>Issued On: {result.date}</Typography>
            <Typography>Status: {result.status}</Typography>
          </Box>
        )}
      </Paper>
    </Box>
  );
}

export default Verify;

