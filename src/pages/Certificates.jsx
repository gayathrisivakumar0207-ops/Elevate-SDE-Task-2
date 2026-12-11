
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

function Certificates() {
  const [certificates, setCertificates] = useState([
    {
      id: 'CERT-0001',
      name: 'Gayathri',
      phone: '9876543210',
      city: 'Karur',
      state: 'Tamil Nadu',
      date: '11-12-2026',
      status: 'Valid'
    }
  ]);

  const revokeCertificate = (id) => {
  setCertificates((currentCertificates) =>
    currentCertificates.map((cert) =>
      cert.id === id ? { ...cert, status: 'Revoked' } : cert
    )
  );
};

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Certificates
      </Typography>

      <Paper sx={{ width: '100%', overflowX: 'auto' }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Certificate ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Phone</TableCell>
              <TableCell>City</TableCell>
              <TableCell>State</TableCell>
              <TableCell>Issued On</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {certificates.map((cert) => (
              <TableRow key={cert.id}>
                <TableCell>{cert.id}</TableCell>
                <TableCell>{cert.name}</TableCell>
                <TableCell>{cert.phone}</TableCell>
                <TableCell>{cert.city}</TableCell>
                <TableCell>{cert.state}</TableCell>
                <TableCell>{cert.date}</TableCell>
                <TableCell>{cert.status}</TableCell>
                <TableCell>
                  <Button
                    variant="contained"
                    color="error"
                    size="small"
                    disabled={cert.status === 'Revoked'}
                    onClick={() => revokeCertificate(cert.id)}
                  >
                    Revoke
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

export default Certificates;
