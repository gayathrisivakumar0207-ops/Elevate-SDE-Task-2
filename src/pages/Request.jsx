
import React, { useState } from 'react';
import {
  Box,
  Button,
  TextField,
  Typography,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormLabel,
  MenuItem
} from '@mui/material';

function Request() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    gender: '',
    city: '',
    state: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const states = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam',
    'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat',
    'Haryana', 'Himachal Pradesh', 'Jharkhand',
    'Karnataka', 'Kerala', 'Madhya Pradesh',
    'Maharashtra', 'Manipur', 'Meghalaya',
    'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
    'Rajasthan', 'Sikkim', 'Tamil Nadu',
    'Telangana', 'Tripura', 'Uttar Pradesh',
    'Uttarakhand', 'West Bengal'
  ];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name || !form.phone || !form.gender ||
      !form.city || !form.state
    ) {
      alert('Please fill all fields');
      return;
    }

    setSubmitted(true);
  };

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto', p: 4 }}>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Request Certificate
      </Typography>

      <Box component="form" onSubmit={handleSubmit}>
        <TextField
          fullWidth label="Name" name="name"
          value={form.name} onChange={handleChange}
          margin="normal"
        />

        <TextField
          fullWidth label="Phone" name="phone"
          type="tel" value={form.phone}
          onChange={handleChange} margin="normal"
        />

        <FormLabel sx={{ mt: 2 }}>Gender</FormLabel>
        <RadioGroup row name="gender" value={form.gender}
          onChange={handleChange}>
          <FormControlLabel value="Male" control={<Radio />} label="Male" />
          <FormControlLabel value="Female" control={<Radio />} label="Female" />
          <FormControlLabel value="Other" control={<Radio />} label="Other" />
        </RadioGroup>

        <TextField
          fullWidth label="City" name="city"
          value={form.city} onChange={handleChange}
          margin="normal"
        />

        <TextField
          select fullWidth label="State" name="state"
          value={form.state} onChange={handleChange}
          margin="normal"
        >
          {states.map((state) => (
            <MenuItem key={state} value={state}>
              {state}
            </MenuItem>
          ))}
        </TextField>

        <Button type="submit" variant="contained"
          fullWidth sx={{ mt: 3 }}>
          Submit
        </Button>
      </Box>

      {submitted && (
        <Box sx={{ mt: 3, color: 'green' }}>
          <Typography>Application submitted successfully!</Typography>
          <Typography>Application ID: #APP-0001</Typography>
        </Box>
      )}
    </Box>
  );
}

export default Request;
