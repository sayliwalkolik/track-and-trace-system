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
import { addProducts } from '../../../Services/Product/product.service';
import AddIcon from '@mui/icons-material/Add';

const AddProduct = () => {
  const [productName, setProductName] = useState(null);
  const [productDescription, setProductDescription] = useState(null);
  const [UOM, setUOM] = useState(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('success');

  const addNewProduct = async () => {
    try {
      const newProduct = {
        productName,
        productDescription,
        UOM
      }

      const resp = await addProducts(newProduct);
      console.log(resp);

      setSnackbarMessage(resp?.message);
      setSnackbarSeverity('success');
      setSnackbarOpen(true);

      setProductName('');
      setProductDescription('');
      setUOM('');
    } catch (error) {
      console.log(error);
      setSnackbarMessage('Failed To Add New Product');
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
    }
  }

  const styles = {
    thinBorder: {
      border: "0.5px solid #E5E7EB",
      //boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
      backgroundColor: "rgba(255,255,255, 0.24)",
    },
  };

  return (
    <div style={{ ...styles.thinBorder, width: '30%', justifyContent: 'center', margin: 'auto', borderRadius: '20px', padding: 50, gap: 5 }}>
      <Typography variant='h5' fontWeight='bold'>Add New Product</Typography>
      <Divider sx={{ padding :  1 }} />
      <Box sx={{ display: 'flex', justifyContent: 'center', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
        <TextField
          type="text"
          name="productName"
          label="product Name"
          variant="outlined"
          required
          margin="normal"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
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
          name="productDescription"
          label="product Description"
          variant="outlined"
          required
          margin="normal"
          value={productDescription}
          onChange={(e) => setProductDescription(e.target.value)}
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
          name="UOM"
          label="UOM"
          variant="outlined"
          required
          margin="normal"
          value={UOM}
          onChange={(e) => setUOM(e.target.value)}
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
        {/* <Divider sx={{ padding :  1 }} /> */}
        <Button variant='outlined' onClick={addNewProduct}> 
          <AddIcon />
          Add
        </Button>
      </Box>
      <Snackbar open={snackbarOpen} autoHideDuration={3000} onClose={() => setSnackbarOpen(false)}>
        <Alert onClose={() => setSnackbarOpen(false)} severity={snackbarSeverity} sx={{ width: '100%' }}>
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </div>
  )
}

export default AddProduct
