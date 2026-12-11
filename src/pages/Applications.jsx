
import React, { useState } from 'react';
import {
  Box,
  Button,
  Typography,
  Paper,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell
} from '@mui/material';

function Applications() {
  const [applications, setApplications] = useState([
    {
      id: '#APP-0001',
      name: 'Gayathri',
      phone: '9876543210',
      gender: 'Female',
      city: 'Karur',
      state: 'Tamil Nadu',
      status: 'Pending'
    }
  ]);

  const updateStatus = (id, status) => {
  setApplications((currentApplications) =>
    currentApplications.map((app) =>
      app.id === id ? { ...app, status: status } : app
    )
  );
};

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Applications
      </Typography>

      <Paper sx={{ width: '100%', overflowX: 'auto' }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Application ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Phone</TableCell>
              <TableCell>Gender</TableCell>
              <TableCell>City</TableCell>
              <TableCell>State</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {applications.map((app) => (
              <TableRow key={app.id}>
                <TableCell>{app.id}</TableCell>
                <TableCell>{app.name}</TableCell>
                <TableCell>{app.phone}</TableCell>
                <TableCell>{app.gender}</TableCell>
                <TableCell>{app.city}</TableCell>
                <TableCell>{app.state}</TableCell>
                <TableCell>{app.status}</TableCell>
                <TableCell>
                  <Button
                    size="small"
                    variant="contained"
                    color="success"
                    onClick={() => updateStatus(app.id, 'Approved')}
                  >
                    Issue
                  </Button>

                  <Button
                    size="small"
                    variant="contained"
                    color="error"
                    sx={{ ml: 1 }}
                    onClick={() => updateStatus(app.id, 'Rejected')}
                  >
                    Reject
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
}

export default Applications;
