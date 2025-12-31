import React, { useState } from 'react'
import {
  Alert,
  Box,
  Button,
  Divider,
  Paper,
  Snackbar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { addProjects } from '../../../Services/Projects/project.service';

const AddProject = () => {
  const [projectName, setProjectName] = useState(null);
  const [client, setClient] = useState({
    name: '',
    address: '',
    contact: '',
    email: ''
  });
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('success');


  const addNewProject = async () => {
    try {
      const project = {
        projectName,
        ...client
      }
      console.log(project);
      
      const resp = await addProjects(project);
      console.log(resp);

      setSnackbarMessage(resp?.message);
      setSnackbarSeverity('success');
      setSnackbarOpen(true);

      setProjectName('');
    } catch (error) {
      console.log(error);
      setSnackbarMessage('Failed To Add New Project');
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setClient((prevClient) => ({
      ...prevClient,
      [name]: value,
    }));
  };

  const styles = {
    thinBorder: {
      border: "0.5px solid #E5E7EB",
      //boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
      backgroundColor: "rgba(255,255,255, 0.24)",
    },
  };

  return (
    <div style={{ ...styles.thinBorder, width: '30%', justifyContent: 'center', margin: 'auto', borderRadius: '20px', padding: 50, gap: 5 }}>
      <Typography variant='h5' fontWeight='bold'>Add New Projects</Typography>
      <Divider sx={{ padding: 1 }} />
      <Box sx={{ display: 'flex', justifyContent: 'center',flexWrap : 'wrap', alignItems: 'center', gap: 2 }}>
        <TextField
          type="text"
          name="projectName"
          label="Project Name"
          variant="outlined"
          required
          margin="normal"
          value={projectName}
          onChange={(e) => setProjectName(e.target.value)}
          sx={{
            marginTop: 4,
            "& .MuiOutlinedInput-root": {
              borderRadius: "10px",
            },
            // maxWidth: 600,
          }}
          InputLabelProps={{
            shrink: true,
          }}
        />
        <TextField
          type="text"
          name="name"
          label="Client Name"
          variant="outlined"
          required
          margin="normal"
          value={client.name}
          onChange={handleChange}
          sx={{
            marginTop: 4,
            "& .MuiOutlinedInput-root": {
              borderRadius: "10px",
            },
            // maxWidth: 600,
          }}
          InputLabelProps={{
            shrink: true,
          }}
        />
         <TextField
          type="text"
          name="address"
          label="Client Address"
          variant="outlined"
          required
          margin="normal"
          value={client.address}
          onChange={handleChange}
          sx={{
            marginTop: 4,
            "& .MuiOutlinedInput-root": {
              borderRadius: "10px",
            },
            // maxWidth: 600,
          }}
          InputLabelProps={{
            shrink: true,
          }}
        />
         <TextField
          type="text"
          name="contact"
          label="Client Contact"
          variant="outlined"
          required
          margin="normal"
          value={client.contact}
          onChange={handleChange}
          sx={{
            marginTop: 4,
            "& .MuiOutlinedInput-root": {
              borderRadius: "10px",
            },
            // maxWidth: 600,
          }}
          InputLabelProps={{
            shrink: true,
          }}
        />
         <TextField
          type="text"
          name="email"
          label="Client Email"
          variant="outlined"
          required
          margin="normal"
          value={client.email}
          onChange={handleChange}
          sx={{
            marginTop: 4,
            "& .MuiOutlinedInput-root": {
              borderRadius: "10px",
            },
            // maxWidth: 600,
          }}
          InputLabelProps={{
            shrink: true,
          }}
        />
      </Box>
        <Button variant='outlined' onClick={addNewProject} sx={{ mt : 2}}>
          submit
        </Button>
      <Snackbar open={snackbarOpen} autoHideDuration={3000} onClose={() => setSnackbarOpen(false)}>
        <Alert onClose={() => setSnackbarOpen(false)} severity={snackbarSeverity} sx={{ width: '100%' }}>
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </div>
  )
}

export default AddProject
