import React from "react";
import { TextField, Box } from "@mui/material";

function FinancialInfo({ formData, handleChange }) {
  return (
    <Box>
      {/* <Typography variant="h6" gutterBottom>Financial Information</Typography> */}
      <Box sx={{ display: "flex", justifyContent: "space-evenly", gap: "10px" }}>
        <TextField
          label="Bank Name"
          name="bankName"
          onChange={handleChange}
          value={formData.bankName}
          fullWidth
          margin="normal"
          required
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: '10px',
            }
          }}
        />
        <TextField
          label="Branch Name"
          name="branchName"
          onChange={handleChange}
          value={formData.branchName}
          fullWidth
          margin="normal"
          required
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: '10px',
            }
          }}
        />
      </Box>
      <Box sx={{ display: "flex", justifyContent: "space-evenly", gap: "10px" }}>
        <TextField
          label="Beneficiary Name"
          name="beneficiaryName"
          onChange={handleChange}
          value={formData.beneficiaryName}
          fullWidth
          margin="normal"
          required
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: '10px',
            }
          }}
        />
        <TextField
          label="Account Number"
          name="accountNo"
          type="number"
          onChange={handleChange}
          value={formData.accountNo}
          fullWidth
          margin="normal"
          required
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: '10px',
            }
          }}
        />
      </Box>
      <TextField
        label="Bank Address"
        name="bankAddress"
        onChange={handleChange}
        value={formData.bankAddress}
        fullWidth
        margin="normal"
        required
        sx={{
          '& .MuiOutlinedInput-root': {
            borderRadius: '10px',
          }
        }}
      />
    </Box>
  );
}

export default FinancialInfo;
