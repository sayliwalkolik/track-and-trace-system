import React from "react";
import { Box, Typography, Grid, Paper, Divider } from "@mui/material";

function Submit({ formData }) {
  return (
    <Box>
      {/* <Typography variant="h6" gutterBottom>Review & Submit</Typography> */}
      {/* <Divider sx={{ marginTop : '10px'}}/> */}
      <Paper sx={{ marginTop: "10px", padding: "20px", boxShadow : 0, bgcolor : 'rgba(255,255,255, 0)' }}>
        <Grid container spacing={2}>
          <Grid item xs={6}>
            <Typography variant="body1" textAlign="left">
              <strong>Vendor Name:</strong> {formData.vendorName}
            </Typography>
            <Typography variant="body1" textAlign="left">
              <strong>Address:</strong> {formData.address}
            </Typography>
            <Typography variant="body1" textAlign="left">
              <strong>City:</strong> {formData.city}
            </Typography>
            <Typography variant="body1" textAlign="left">
              <strong>State:</strong> {formData.state}
            </Typography>
            <Typography variant="body1" textAlign="left">
              <strong>Postal Code:</strong> {formData.postalCode}
            </Typography>
            <Typography variant="body1" textAlign="left">
              <strong>Country:</strong> {formData.country}
            </Typography>
            <Typography variant="body1" textAlign="left">
              <strong>Phone:</strong> {formData.phone}
            </Typography>
            <Typography variant="body1" textAlign="left">
              <strong>Email:</strong> {formData.email}
            </Typography>
            <Typography variant="body1" textAlign="left">
              <strong>Website:</strong> {formData.website}
            </Typography>
            <Typography variant="body1" textAlign="left">
              <strong>GST No:</strong> {formData.gstNo}
            </Typography>
            <Typography variant="body1" textAlign="left">
              <strong>PAN No:</strong> {formData.panNo}
            </Typography>
            <Typography variant="body1" textAlign="left">
              <strong>Additional Info:</strong>{" "}
              {formData.additionalInfo instanceof File
                ? formData.additionalInfo.name
                : formData.additionalInfo}
            </Typography>
          </Grid>
          <Divider flexItem />
          <Grid item xs={6}>
            <Typography variant="body1" textAlign="left">
              <strong>Firm Type:</strong> {formData.firmType}
            </Typography>
            <Typography variant="body1" textAlign="left">
              <strong>Firm Status:</strong> {formData.firmStatus}
            </Typography>
            <Typography variant="body1" textAlign="left">
              <strong>MSME Status:</strong> {formData.msmeStatus}
            </Typography>
            <Typography variant="body1" textAlign="left">
              <strong>Contact Person:</strong> {formData.contactPerson}
            </Typography>
            <Typography variant="body1" textAlign="left">
              <strong>Contact Person Designation:</strong>{" "}
              {formData.contactPersonDesignation}
            </Typography>
            <Typography variant="body1" textAlign="left">
              <strong>Firm Services:</strong> {formData.firmServices}
            </Typography>
            <Typography variant="body1" textAlign="left">
              <strong>Bank Name:</strong> {formData.bankName}
            </Typography>
            <Typography variant="body1" textAlign="left">
              <strong>Branch Name:</strong> {formData.branchName}
            </Typography>
            <Typography variant="body1" textAlign="left">
              <strong>Beneficiary Name:</strong> {formData.beneficiaryName}
            </Typography>
            <Typography variant="body1" textAlign="left">
              <strong>Account Number:</strong> {formData.accountNumber}
            </Typography>
            <Typography variant="body1" textAlign="left">
              <strong>Bank Address:</strong> {formData.bankAddress}
            </Typography>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
}

export default Submit;
